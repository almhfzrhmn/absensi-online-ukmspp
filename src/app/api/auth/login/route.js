import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { identifier, password } = body;

    if (!identifier || !password) {
      return NextResponse.json(
        {
          success: false,
          error_code: "CREDENTIALS_REQUIRED",
          message: "Email/NPM dan kata sandi wajib diisi.",
        },
        { status: 400 }
      );
    }

    const cleanIdentifier = String(identifier).trim();
    const adminSupabase = createAdminClient();
    let targetEmail = cleanIdentifier;

    // 1. Jika identifier adalah angka (NPM), cari email terdaftar di database anggota
    if (/^\d+$/.test(cleanIdentifier)) {
      const { data: member, error: memberError } = await adminSupabase
        .from("anggota")
        .select("id_internal, npm, email")
        .eq("npm", cleanIdentifier)
        .maybeSingle();

      if (memberError) {
        console.error("Database error saat cek anggota:", memberError);
        return NextResponse.json(
          { success: false, message: "Gagal menghubungkan ke database anggota." },
          { status: 500 }
        );
      }

      if (!member) {
        return NextResponse.json(
          {
            success: false,
            error_code: "USER_NOT_FOUND",
            message: "NPM tidak terdaftar dalam Data Master Anggota UKM.",
          },
          { status: 404 }
        );
      }

      if (!member.email) {
        return NextResponse.json(
          {
            success: false,
            error_code: "ACCOUNT_NOT_ACTIVATED",
            message:
              "Akun untuk NPM ini belum diaktivasi. Silakan lakukan aktivasi akun terlebih dahulu.",
          },
          { status: 403 }
        );
      }

      targetEmail = member.email;
    }

    // 2. Autentikasi dengan Supabase Auth via server client
    const serverSupabase = await createClient();
    const { data: authData, error: authError } = await serverSupabase.auth.signInWithPassword({
      email: targetEmail,
      password: password,
    });

    if (authError || !authData?.user) {
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_CREDENTIALS",
          message: "Email/NPM atau kata sandi tidak cocok.",
        },
        { status: 401 }
      );
    }

    const authUser = authData.user;

    // 3. Ambil data profil relasi dari tabel akun dan anggota
    const { data: account, error: accountError } = await adminSupabase
      .from("akun")
      .select("role, anggota(*)")
      .eq("auth_user_id", authUser.id)
      .maybeSingle();

    if (accountError) {
      console.error("Database error saat ambil relasi akun:", accountError);
    }

    const memberDetails = account?.anggota || {};

    const userData = {
      id_internal: memberDetails.id_internal || authUser.id,
      nama: memberDetails.nama || authUser.user_metadata?.nama || "Anggota UKM",
      npm: memberDetails.npm || authUser.user_metadata?.npm || "",
      email: targetEmail,
      role: account?.role || "anggota",
      jenis_anggota: memberDetails.jenis_anggota || "Tetap",
      nomor_anggota: memberDetails.nomor_anggota || null,
      nomor_unik: memberDetails.nomor_unik || null,
      fakultas: memberDetails.fakultas || "-",
      jurusan: memberDetails.jurusan || "-",
      status_keanggotaan: memberDetails.status_keanggotaan || "Aktif",
      token: authData.session?.access_token || null,
    };

    const response = NextResponse.json(
      {
        success: true,
        message: `Login berhasil. Selamat datang kembali, ${userData.nama}!`,
        data: userData,
      },
      { status: 200 }
    );

    // Simpan session cookie pembantu
    response.cookies.set("spp_user_session", JSON.stringify(userData), {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 hari
      path: "/",
      sameSite: "lax",
    });

    return response;
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      {
        success: false,
        error_code: "SERVER_ERROR",
        message: "Terjadi kesalahan internal server saat memproses login.",
      },
      { status: 500 }
    );
  }
}
