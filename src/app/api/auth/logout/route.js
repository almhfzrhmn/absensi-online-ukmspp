import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut().catch(() => {});

    const response = NextResponse.json(
      {
        success: true,
        message: "Berhasil logout.",
      },
      { status: 200 }
    );

    // Clear cookies
    response.cookies.set("spp_user_session", "", {
      maxAge: 0,
      path: "/",
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Gagal logout.",
      },
      { status: 500 }
    );
  }
}
