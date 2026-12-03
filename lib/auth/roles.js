// Role disimpan sebagai enum 'admin' | 'anggota', tapi beberapa tempat
// menulis 'Admin'/'Anggota'. Bandingkan tanpa peduli huruf besar/kecil.
export function isAdminRole(role) {
  return String(role || "").toLowerCase() === "admin";
}

// Satu sumber kebenaran untuk guard route (dipakai proxy.js).
export function getRouteRedirect(path, user, role) {
  const isAdminRoute = path.startsWith("/admin");
  const isProtectedRoute =
    path.startsWith("/dashboard") ||
    path.startsWith("/announcement") ||
    isAdminRoute;
  const isGuestRoute =
    path.startsWith("/auth/login") || path.startsWith("/auth/register");

  if (isProtectedRoute && !user) {
    return `/auth/login?redirectedFrom=${encodeURIComponent(path)}`;
  }

  if (isAdminRoute && !isAdminRole(role)) {
    return "/dashboard";
  }

  if (isGuestRoute && user) {
    return "/dashboard";
  }

  return null;
}
