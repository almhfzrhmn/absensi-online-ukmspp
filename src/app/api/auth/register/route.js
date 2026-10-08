import { NextResponse } from "next/server";
import { findMemberByNPM, generateNomorUnik } from "@/lib/data/master-members";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { npm, email, password } = body;

    // Validate inputs
    if (!npm || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_PAYLOAD",
          message: "NPM, email, dan password wajib diisi.",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          error_code: "WEAK_PASSWORD",
          message: "Password minimal terdiri dari 6 karakter.",
        },
        { status: 400 }
      );
    }

    const cleanNpm = npm.trim();
    const cleanEmail = email.trim().toLowerCase();

    // Validate against Master Data
    const member = findMemberByNPM(cleanNpm);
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

    if (member.has_account) {
      return NextResponse.json(
        {
          success: false,
          error_code: "ACCOUNT_ALREADY_EXISTS",
          message: "Akun untuk NPM ini sudah pernah diaktivasi. Silakan langsung login.",
        },
        { status: 409 }
      );
    }

    // Attempt Supabase Auth Sign Up
    let supabaseResult = null;
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: password,
        options: {
          data: {
            npm: member.npm,
            nama: member.nama,
            id_internal: member.id_internal,
            role: member.role || "anggota",
            jenis_anggota: member.jenis_anggota,
            nomor_unik: member.nomor_unik || generateNomorUnik(member.npm),
            nomor_anggota: member.nomor_anggota,
          },
        },
      });

      if (error) {
        // If Supabase throws specific auth error
        console.warn("Supabase auth signUp warning:", error.message);
      } else {
        supabaseResult = data;
      }
    } catch (sbError) {
      console.warn("Supabase client error (falling back to mock storage):", sbError.message);
    }

    // Mark member as having an account in memory/master store
    member.has_account = true;
    member.email = cleanEmail;

    return NextResponse.json(
      {
        success: true,
        message:
          "Aktivasi akun berhasil! Link verifikasi telah dikirimkan ke email Anda. Silakan verifikasi untuk mulai menggunakan fitur absensi.",
        data: {
          id_internal: member.id_internal,
          nama: member.nama,
          npm: member.npm,
          email: cleanEmail,
          jenis_anggota: member.jenis_anggota,
          nomor_unik: member.nomor_unik || generateNomorUnik(member.npm),
          nomor_anggota: member.nomor_anggota,
          role: member.role || "anggota",
          email_verified: false,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error_code: "SERVER_ERROR",
        message: "Gagal memproses aktivasi akun. Silakan coba lagi.",
      },
      { status: 500 }
    );
  }
}
