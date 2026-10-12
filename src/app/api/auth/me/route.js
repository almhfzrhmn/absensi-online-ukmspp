import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const serverSupabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await serverSupabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        {
          success: false,
          message: "Belum terautentikasi.",
        },
        { status: 401 }
      );
    }

    // Ambil data detail profil dari tabel akun join anggota
    const adminSupabase = createAdminClient();
    const { data: account, error: accountError } = await adminSupabase
      .from("akun")
      .select("role, anggota(*)")
      .eq("auth_user_id", user.id)
      .maybeSingle();

    if (accountError) {
      console.error("Error fetching account in /api/auth/me:", accountError);
    }

    const member = account?.anggota || {};

    const profileData = {
      id_internal: member.id_internal || user.id,
      nama: member.nama || user.user_metadata?.nama || "Anggota UKM",
      npm: member.npm || user.user_metadata?.npm || "",
      email: user.email,
      role: account?.role || "anggota",
      jenis_anggota: member.jenis_anggota || "Tetap",
      nomor_anggota: member.nomor_anggota || null,
      nomor_unik: member.nomor_unik || null,
      fakultas: member.fakultas || "-",
      jurusan: member.jurusan || "-",
      status_keanggotaan: member.status_keanggotaan || "Aktif",
    };

    return NextResponse.json(
      {
        success: true,
        data: profileData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Me API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data sesi pengguna.",
      },
      { status: 500 }
    );
  }
}
