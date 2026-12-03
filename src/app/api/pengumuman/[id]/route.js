import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(_request, { params }) {
  try {
    const serverSupabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await serverSupabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: "Kamu harus login dulu!" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const adminSupabase = await createAdminClient();
    const { data, error } = await adminSupabase
      .from("pengumuman")
      .select("id_pengumuman, judul_pengumuman, isi_pengumuman, created_at")
      .eq("id_pengumuman", id)
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { success: false, message: "Gagal mengambil detail pengumuman." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, message: "Pengumuman tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("GET /api/pengumuman/[id] error:", err);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
