import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/updateSession";

export async function middleware(request) {
    // Get active user and response with new token
    const {response, user} = await updateSession(request);
    const path = request.nextUrl.pathname;

    // LOGIN ONLY Route
    const isProtectedRoute = path.startsWith("/dashboard") || path.startsWith("/admin");

    // GUEST ROUTE
    const isGuestRoute = path.startsWith("/auth/login") || path.startsWith("/auth/register");

    if (isProtectedRoute && !user) {
        const loginUrl = new URL("/auth/login", request.url);
        loginUrl.searchParams.set("redirectedFrom", path);
        return NextResponse.redirect(loginUrl);
    }

    if (isGuestRoute && user) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return response;
}

export const config = {
    matcher : [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ]
}