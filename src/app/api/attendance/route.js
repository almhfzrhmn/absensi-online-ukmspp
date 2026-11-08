import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";

function getDistanceInMeters(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // Earth Radius
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.Pi) / 180;
    const deltaPhi = ((lat1 - lat2) * Math.PI) / 180;
    const deltaLambda = ((lon1 - lon2) * Math.PI) / 180;

    const a = 
        Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
        Math.cos(phi1) * Math.cos(phi2) * 
        Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
}

export async function POST(request) {
    try {

        const body = await request.json();
        const {
            id_agenda, status_kehadiran, waktu_absensi, latitude_absen, longitude_absen
        } = body;
    
        // Check User Session
        const serverSupabase = await createClient();
        const {data : {user}, error : {authError}} = await serverSupabase.auth.getUser();
    
        if (authError || !user) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Kamu harus login dulu!"
                },
                {status : 401}
            );
        }
    
        const adminSupabase = await createAdminClient();
    
        // GET USER ACCOUNT DATA FROM DATABASE
        const {data : account} = await adminSupabase
            .from("akun")
            .select("id_internal, role, anggota(status_keanggotaan,nama)")
            .eq("auth_user_id", user.id)
            .maybeSingle()
    
        
        // CHECK IF ACCOUNT EXISTS
        if (!account || !account.id_internal) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Akun tidak ditemukan!",
                },
                {status : 404}
            )
        };
    
        // GET AGENDA DATA FROM SUPABASE
        const {data : agenda, error : agendaError} = await adminSupabase
            .from("agenda")
            .select("id_agenda, nama_kegiatan, jadwal_mulai, jadwal_selesai, latitude_pusat, longitude_pusat, radius_meter")
            .eq("id_agenda", id_agenda)
            .maybeSingle()
    
        // CHECK IF AGENDA EXISTS
        if (agendaError || !agenda) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Agenda tidak ditemukan!",
                },
                {
                    status : 404
                }
            )
        };
    
        const now = new Date();
        const waktuMulai = new Date(agenda.jadwal_mulai);
        const waktuSelesai = new Date(agenda.jadwal_selesai);
    
        // CHECK IF CURRENT TIME IS WITHIN AGENDA TIME RANGE
        if (now < waktuMulai) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Agenda belum dimulai!",
                },
                {
                    status : 400
                }
            )
        }
    
        if (now > waktuSelesai) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Agenda sudah selesai!",
                },
                {
                    status : 400
                }
            )
        };
    
        // PREVENT DUPLICATE ATTENDANCE RECORDS
        const {data : existingAttendance} = await adminSupabase
            .from("absensi")
            .select("id_absensi")
            .eq("id_internal", account.id_internal)
            .eq("id_agenda", id_agenda)
            .maybeSingle()
    
        if (existingAttendance) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Kamu sudah absen untuk agenda ini!",
                    error_code : "ALREADY_ATTENDED"
                },
                {
                    status : 400
                }
            )
        };
    
        // CHECK IF USER IS WITHIN RADIUS
        let jarak = null;
    
        if(status_kehadiran === "Hadir") {
            if (latitude_absen == null || longitude_absen == null) {
                return NextResponse.json(
                    {
                        success : false,
                        message : "Koordinat lokasi wajib diikutsertakan ketika absen hadir"
                    },
                    {
                        status : 400
                    }
                )
            }
    
            jarak = getDistanceInMeters(
                latitude_absen,
                longitude_absen,
                agenda.latitude_pusat,
                agenda.longitude_pusat
            );
    
            const radiusMax = agenda.radius_meter || 200;
    
            if (jarak > radiusMax) {
                return NextResponse.json(
                    {
                        success : false,
                        message : `Kamu berada di luar radius absen. Jarak kamu dari lokasi : ${jarak} meter. Jarak toleransi : ${radiusMax} meter. Pindah ke lokasi yang lebih dekat`
                    },
                    {
                        status : 400
                    }
                )
            }
        }
    
        // SUCCESS : INSERT ATTENDANCE RECORD
        const {data : newAttendance, error : insertError} = await adminSupabase
            .from("absensi")
            .insert(
                {
                    id_internal : account.id_internal,
                    id_agenda : id_agenda,
                    waktu_absensi : waktu_absensi,
                    status_kehadiran : status_kehadiran,
                    latitude_absen : latitude_absen,
                    longitude_absen : longitude_absen
                }
            )
            .select()
            .single()
    
        if (insertError) {
            console.error("Error saat mencatat absensi : ", insertError);
            return NextResponse.json(
                {
                    success : false,
                    message : "Terjadi kesalahan saat mencatat absensi. Silahkan coba lagi."
                },
                {
                    status : 500
                }
            )
        }
    
        return NextResponse.json(
            {
                success : true,
                message : `Absensi berhasil dicatat. Status kehadiran : ${status_kehadiran}. Jarak dari lokasi : ${jarak} meter.`,
                data : {
                    id_absensi : newAttendance.id_absensi,
                    waktu_absensi : newAttendance.waktu_absensi,
                    jarak_absen : getDistanceInMeters
                }
            },
            {
                status : 201
            }
        );
    } catch (error) {
        console.error("Error saat memproses absensi : ", error);
        return NextResponse.json(
            {
                success : false,
                message : "Internal Server Error"
            },
            {
                status : 500
            }
        )
    }
}