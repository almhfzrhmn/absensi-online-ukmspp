import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const npm = searchParams.get("npm");

  if (!npm || npm.length < 6) {
    return NextResponse.json({ exists: false, message: "NPM terlalu pendek" }, { status: 400 });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("anggota")
      .select("id_internal")
      .eq("npm", npm)
      .maybeSingle();

    if (error) {
      console.error("Error checking NPM:", error);
      return NextResponse.json({ exists: false, message: "Gagal memeriksa NPM" }, { status: 500 });
    }

    return NextResponse.json({ exists: !!data });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json({ exists: false, message: "Terjadi kesalahan server" }, { status: 500 });
  }
}