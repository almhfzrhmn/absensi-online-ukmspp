import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request) {
    try {
        const body  = await request.json();
        const {npm} = body;

        // =======================================
        // VALIDASI INPUT
        // =======================================

        // NPM Wajib Diisi
        if (!npm || typeof npm !=='string' && typeof npm !=='number') {
            return NextResponse.json(
                {
                    success : false,
                    message : "NPM Wajib Diisi!",
                    error_code : "INVALID_INPUT"
                },
                {status : 400}
            );
        };
        
        const cleanNpm = String(npm).trim();

        // NPM Wajib Angka
        const npmDigits = cleanNpm.replace(/\s+/g, "");
        if(!/^\d+$/.test(npmDigits)) {
            return NextResponse.json(
                {
                    success : false,
                    message : "NPM Wajib Berupa Angka!",
                    error_code : "INVALID_FORMAT",
                },
                {status : 400}
            );
        };

        // =============================================
        // CEK DATA KE DATA MASTER
        // =============================================

        // 1. Buat Client Supabase
        const supabase = createAdminClient();

        // 2. Cari NPM di tabel anggota
        // Coba dengan string dulu (untuk kolom text/varchar),
        // jika tidak ditemukan dan tidak ada error, coba dengan number (untuk kolom bigint/integer)
        let member = null;
        let memberError = null;

        ({ data: member, error: memberError } = await supabase
            .from("anggota")
            .select("id_internal, npm, nama, email, fakultas,jurusan, no_hp, status_keanggotaan, jenis_anggota")
            .eq("npm", npmDigits)
            .maybeSingle());

        // Jika tidak ditemukan dengan string dan tidak ada error, coba dengan number
        if (!member && !memberError) {
            ({ data: member, error: memberError } = await supabase
                .from("anggota")
                .select("id_internal, npm, nama, email, fakultas,jurusan, no_hp, status_keanggotaan, jenis_anggota")
                .eq("npm", Number(npmDigits))
                .maybeSingle());
        }

        // Debug log untuk troubleshooting di production
        console.log("Validate NPM:", { inputNpm: npmDigits, found: !!member, error: memberError?.message });

        // Gagal menghubungkan ke server
        if (memberError) {
            console.error("Database Error", memberError)
            return NextResponse.json(
                { success: false, message: "Gagal memverifikasi data ke server" },
                { status: 500 }
            );
        }

        // NPM tidak terdaftar
        if(!member){
            return NextResponse.json(
                {
                    success : false, 
                    message : "NPM kamu belum terdaftar di database anggota UKM",
                    error_code : "DATA_NOT_FOUND!"
                },
                {status : 404}
            );
        }

        // Cek Apakah Akun Sudah Terdaftar?
        const {data : existingAccount, error : accountError} = await supabase
            .from("akun")
            .select("id_akun")
            .eq("id_internal", member.id_internal)
            .maybeSingle()
        if(accountError) {
            console.error("Database Error", accountError)
            return NextResponse.json(
                {success : false, message : "Gagal memeriksa status akun"},
                {status : 500}
            );
        }

        if(existingAccount) {
            return NextResponse.json(
                {success : false, message : "NPM Ini Sudah Punya Akun. Silahkan Langsung Login"},
                {status : 409}
            )
        }

        // Sukses
        if(member) {
            return NextResponse.json(
                {
                    success : true, 
                    message : "NPM ditemukan dan siap diaktivasi.",
                    data : {

                    id_internal : member.id_internal,
                    nama : member.nama,
                    npm : member.npm,
                    email : member.email,
                    fakultas : member.fakultas,
                    jurusan : member.jurusan,
                    jenis_anggota : member.jenis_anggota,
                    status_keanggotaan : member.status_keanggotaan,
                    no_hp : member.no_hp
                }
            },
            {status : 200}
            );
        }
        

    } catch (error) {
        console.error("NPM validation error", error);
        return NextResponse.json(
            {success : false, message : "Terjadi kesalahan pada server"},
            {status : 500}
        )
    }

}