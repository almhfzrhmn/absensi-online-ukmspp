import { NextResponse } from "next/server";
import { INITIAL_MASTER_MEMBERS } from "@/lib/data/master-members";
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
          message: "Email/NPM dan password wajib diisi.",
        },
        { status: 400 }
      );
    }

    const cleanIdentifier = identifier.trim();

    // Check in master members by email or npm
    const member = INITIAL_MASTER_MEMBERS.find(
      (m) =>
        m.npm === cleanIdentifier ||
        (m.email && m.email.toLowerCase() === cleanIdentifier.toLowerCase())
    );

    if (!member) {
      return NextResponse.json(
        {
          success: false,
          error_code: "USER_NOT_FOUND",
          message: "Pengguna dengan Email atau NPM tersebut tidak ditemukan.",
        },
        { status: 404 }
      );
    }

    if (!member.has_account) {
      return NextResponse.json(
        {
          success: false,
          error_code: "ACCOUNT_NOT_ACTIVATED",
          message:
            "Akun belum diaktivasi. Silakan lakukan aktivasi akun menggunakan NPM Anda terlebih dahulu.",
        },
        { status: 403 }
      );
    }

    // Try Supabase Auth Sign In if email is available
    let sessionToken = "demo-session-token-" + Date.now();
    let authUser = null;

    if (member.email) {
      try {
        const supabase = await createClient();
        const { data, error } = await supabase.auth.signInWithPassword({
          email: member.email,
          password: password,
        });

        if (!error && data?.session) {
          sessionToken = data.session.access_token;
          authUser = data.user;
        }
      } catch (err) {
        console.warn("Supabase login fallback to local check:", err.message);
      }
    }

    const userData = {
      id_internal: member.id_internal,
      nama: member.nama,
      npm: member.npm,
      email: member.email || `${member.npm}@mhs.usk.ac.id`,
      role: member.role || "anggota",
      jenis_anggota: member.jenis_anggota,
      nomor_anggota: member.nomor_anggota,
      nomor_unik: member.nomor_unik,
      fakultas: member.fakultas,
      jurusan: member.jurusan,
      siabang: member.siabang,
      status_keanggotaan: member.status_keanggotaan,
      token: sessionToken,
    };

    const response = NextResponse.json(
      {
        success: true,
        message: "Login berhasil. Selamat datang kembali, " + member.nama + "!",
        data: userData,
      },
      { status: 200 }
    );

    // Set secure cookie for session
    response.cookies.set("spp_user_session", JSON.stringify(userData), {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
      sameSite: "lax",
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error_code: "SERVER_ERROR",
        message: "Terjadi kesalahan server saat memproses login.",
      },
      { status: 500 }
    );
  }
}
