import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { INITIAL_MASTER_MEMBERS } from "@/lib/data/master-members";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("spp_user_session");

    if (sessionCookie && sessionCookie.value) {
      try {
        const userData = JSON.parse(sessionCookie.value);
        // Refresh with latest data from master members
        const freshMember = INITIAL_MASTER_MEMBERS.find((m) => m.npm === userData.npm);
        const mergedData = freshMember ? { ...userData, ...freshMember } : userData;

        return NextResponse.json({
          success: true,
          data: mergedData,
        });
      } catch (err) {
        // parsing failed
      }
    }

    // Try Supabase auth session
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const member = INITIAL_MASTER_MEMBERS.find((m) => m.email === user.email);
        return NextResponse.json({
          success: true,
          data: {
            id_internal: member?.id_internal || user.id,
            nama: member?.nama || user.user_metadata?.nama || "Anggota UKM",
            npm: member?.npm || user.user_metadata?.npm || "",
            email: user.email,
            role: member?.role || user.user_metadata?.role || "anggota",
            jenis_anggota: member?.jenis_anggota || "Tetap",
            nomor_anggota: member?.nomor_anggota || null,
            nomor_unik: member?.nomor_unik || null,
            fakultas: member?.fakultas || "-",
            jurusan: member?.jurusan || "-",
            status_keanggotaan: member?.status_keanggotaan || "Aktif",
          },
        });
      }
    } catch (sbErr) {
      // Supabase user fetch failed
    }

    return NextResponse.json(
      {
        success: false,
        message: "Belum terautentikasi.",
      },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data user.",
      },
      { status: 500 }
    );
  }
}
