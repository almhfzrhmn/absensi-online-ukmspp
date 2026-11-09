import {createClient} from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function  GET(request) {
    try {
        const serverSupabase = await createClient();
        const {data : {user}, error : authError} = await serverSupabase.auth.getUser();

        if (authError || !user) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Kamu harus login dulu!"
                },
                {
                    status : 401
                }
            )
        };

        // GET AGENDA FROM DB
        const adminSupabase = await createAdminClient();
        const {data : agendas, error : agendaError} = await adminSupabase
            .from("agenda")
            .select("id_agenda, nama_kegiatan, jadwal_mulai, jadwal_selesai, latitude_pusat, longitude_pusat, radius_meter")
            .order("jadwal_mulai", {ascending : true})
            
        if (agendaError) {
            return NextResponse.json(
                {
                    success : false,
                    message : "Terjadi kesalahan saat mengambil data kegiatan!"
                },
                {
                    status : 500
                }
            )
        }

        const now = new Date();


        const formattedAgendas = (agendas || []).map((agenda) => {
            const jadwalMulai = new Date(agenda.jadwal_mulai);
            const jadwalSelesai = new Date(agenda.jadwal_selesai);

            let statusKegiatan = "Mendatang";
            let can_attend = false;

            if (now >= jadwalMulai && now <= jadwalSelesai) {
                statusKegiatan = "Berlangsung";
                can_attend = true;
            } else if (now > jadwalSelesai) {
                statusKegiatan = "Selesai";
            }

            return {
                ... agenda,
                statusKegiatan,
                can_attend
            }
        });

        return NextResponse.json(
            {
                success : true,
                data : formattedAgendas                
            },
            {
                status : 200
            }
        )
    } catch (error) {
        console.error("Terjadi Kesalahan di GET/api/agenda", error)
        return NextResponse.json(
            {
                success : false,
                message : "INTERNAL_SERVER_ERROR"
            },
            {
                status : 500
            }
        );
    }
    
}