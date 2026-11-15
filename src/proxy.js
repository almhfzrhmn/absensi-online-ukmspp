import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/updateSession";
import { createAdminClient } from "@/lib/supabase/admin";
import { getRouteRedirect } from "@/lib/auth/roles";

export async function proxy(request) {
    // Get active user and response with new token
    const { response, user } = await updateSession(request);
    const path = request.nextUrl.pathname;

    // Ambil role hanya untuk route admin. Service client dipakai agar hasilnya
    // tidak bergantung pada RLS tabel akun (fail-closed: role null = ditolak).
    let role = null;
    if (user && path.startsWith("/admin")) {
        const { data: account } = await createAdminClient()
            .from("akun")
            .select("role")
            .eq("auth_user_id", user.id)
            .maybeSingle();
        role = account?.role ?? null;
    }

    const redirectTo = getRouteRedirect(path, user, role);
    if (redirectTo) {
        return NextResponse.redirect(new URL(redirectTo, request.url));
    }

    return response;
}

export const config = {
    matcher : [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ]
}
