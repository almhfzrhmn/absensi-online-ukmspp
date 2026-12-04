import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  const startedAt = Date.now();

  const checkpoint = (stage) => {
    console.log(
      `[REGISTER] => ${stage} | ${Date.now() - startedAt} ms`
    );
  }

  try {

    checkpoint("01 - Request diterima");
    const body = await request.json();
    checkpoint("02 - JSON dibaca")
    const { npm, email, password } = body;

    // 1. Validasi input
    if (!npm || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_PAYLOAD",
          message: "NPM, email, dan kata sandi wajib diisi.",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          error_code: "WEAK_PASSWORD",
          message: "Kata sandi minimal terdiri dari 6 karakter.",
        },
        { status: 400 }
      );
    }

    const cleanNpm = String(npm).trim();
    const cleanEmail = String(email).trim().toLowerCase();

    checkpoint("03 - Validasi Selesai")

    // 2. Akses DB via Admin Client untuk pengecekan data master
    const adminSupabase = createAdminClient();
    checkpoint("04 - Admin Client Dibuat")

    // Cek apakah NPM terdaftar di tabel anggota
    const { data: member, error: memberError } = await adminSupabase
      .from("anggota")
      .select("id_internal, npm, nama, email, fakultas, jurusan, jenis_anggota, status_keanggotaan, nomor_anggota, nomor_unik")
      .eq("npm", cleanNpm)
      .maybeSingle();

    checkpoint("05 - Query cari anggota selesai")

    if (memberError) {
      console.error("Database error saat cek anggota:", memberError);
      return NextResponse.json(
        { success: false, message: "Gagal memverifikasi data ke database." },
        { status: 500 }
      );
    }

    if (!member) {
      return NextResponse.json(
        {
          success: false,
          error_code: "MEMBER_NOT_FOUND",
          message: "NPM tidak terdaftar dalam Data Master Anggota UKM SPP.",
        },
        { status: 404 }
      );
    }

    // Cek apakah sudah pernah membuat akun di tabel akun
    const { data: existingAccount, error: accountError } = await adminSupabase
      .from("akun")
      .select("id_akun")
      .eq("id_internal", member.id_internal)
      .maybeSingle();

    checkpoint("06 - Pengecekan anggota sudah punya akun atau blm selesai")

    if (accountError) {
      console.error("Database error saat cek akun:", accountError);
      return NextResponse.json(
        { success: false, message: "Gagal memeriksa status kepemilikan akun." },
        { status: 500 }
      );
    }

    if (existingAccount) {
      return NextResponse.json(
        {
          success: false,
          error_code: "ACCOUNT_ALREADY_EXISTS",
          message: "NPM ini sudah memiliki akun aktif. Silakan langsung masuk di halaman login.",
        },
        { status: 409 }
      );
    }

    // 3. Daftarkan user ke Supabase Auth 
    checkpoint("07 - Mulai Signup");
    const serverSupabase = await createClient();
    const { data: authData, error: authError } = await serverSupabase.auth.signUp({
      email: cleanEmail,
      password: password,
      options: {
        data: {
          npm: member.npm,
          nama: member.nama,
          id_internal: member.id_internal,
          jenis_anggota: member.jenis_anggota,
        },
      },
    });

    checkpoint("08 - Sigup selesai")

    if (authError) {
      console.log(
        "[REGISTER] Auth signup gagal : ", {
          name : authError.name,
          message : authError.message,
          status : authError.status,
          code : authError.code,
        }
      );
      return NextResponse.json(
        {
          success: false,
          error_code: "AUTH_SIGNUP_FAILED",
          message: authError.message || "Gagal membuat kredensial akun di Supabase Auth.",
        },
        { status: 400 }
      );
    }

    const authUser = authData?.user;
    if (!authUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Gagal memperoleh ID pengguna setelah pendaftaran.",
        },
        { status: 500 }
      );
    }

    // 4. Buat baris relasi di tabel "akun"
    const { error: insertAkunError } = await adminSupabase.from("akun").insert({
      auth_user_id: authUser.id,
      id_internal: member.id_internal,
      email : member.email,
      role: "Anggota",
    });

    checkpoint("09 - Insert Akun Selesai");

    if (insertAkunError) {
      console.error("Gagal menghubungkan akun ke tabel akun:", insertAkunError);
      return NextResponse.json(
        {
          success: false,
          message: "Akun auth berhasil dibuat, namun gagal menghubungkan data anggota. Hubungi admin.",
        },
        { status: 500 }
      );
    }

    // 5. Simpan email ke baris data master anggota
    const {error : updateAnggotaError} = await adminSupabase
      .from("anggota")
      .update({email : cleanEmail})
      .eq("id_internal", member.id_internal);

    if (updateAnggotaError) {
      console.error("Gagal update anggota : ", updateAnggotaError)
    }

    checkpoint("10 - Update anggota selesai")

    return NextResponse.json(
      {
        success: true,
        message:
          "Aktivasi akun berhasil! Silakan periksa kotak masuk email Anda untuk verifikasi atau langsung login.",
        data: {
          id_internal: member.id_internal,
          nama: member.nama,
          npm: member.npm,
          email: cleanEmail,
          jenis_anggota: member.jenis_anggota,
          nomor_unik: member.nomor_unik,
          nomor_anggota: member.nomor_anggota,
          role: "Anggota",
        },
      },
      { status: 201 },
      checkpoint("11 - Regis selesai")
    );

  } catch (error) {
    console.error("Register API error:", error);
    return NextResponse.json(
      {
        success: false,
        error_code: "SERVER_ERROR",
        message: "Terjadi kesalahan internal server saat memproses aktivasi.",
      },
      { status: 500 }
    );
  }
}
