"use client";

import { Refine } from "@refinedev/core";
import routerProvider from "@refinedev/nextjs-router";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { dataProvider } from "@/src/lib/refine/dataProvider";
import { authProvider } from "@/src/lib/refine/authProvider";
import {
  FileSpreadsheet,
  Calendar,
  Users,
  LayoutDashboard,
  Megaphone,
  LogOut,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Rekap Presensi", href: "/admin/absensi", icon: FileSpreadsheet },
    { label: "Kelola Agenda", href: "/admin/agenda", icon: Calendar },
    { label: "Data Anggota", href: "/admin/anggota", icon: Users },
    { label: "Pengumuman", href: "/admin/pengumuman", icon: Megaphone },
  ];

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/auth/login");
  };

  return (
    <Refine
      routerProvider={routerProvider}
      dataProvider={dataProvider}
      authProvider={authProvider}
      resources={[
        {
          name: "absensi",
          list: "/admin/absensi",
        },
        {
          name: "agenda",
          list: "/admin/agenda",
          create: "/admin/agenda/create",
        },
        {
          name: "anggota",
          list: "/admin/anggota",
          create: "/admin/anggota/create",
          edit: "/admin/anggota/edit/:id",
        },
        {
          name: "pengumuman",
          list: "/admin/pengumuman",
          create: "/admin/pengumuman/create",
          edit: "/admin/pengumuman/edit/:id",
        },
      ]}
    >
      <div className="min-h-screen flex bg-[#f5f5f7]">
        {/* SIDEBAR ADMIN (Apple Minimalist) */}
        <aside className="w-64 bg-white border-r border-[#e5e5ea] flex flex-col justify-between p-6 shrink-0 hidden md:flex">
          <div className="space-y-6">
            {/* Header Brand */}
            <div>
              <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Sekretariat Umum</span>
              </div>
              <h2 className="text-lg font-bold text-[#1d1d1f] tracking-tight">
                Admin Panel SPP
              </h2>
            </div>

            {/* Navigasi Menu */}
            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#0C98F4] text-white shadow-sm"
                        : "text-[#555555] hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Footer Sidebar */}
          <div className="space-y-2 pt-6 border-t border-[#e5e5ea]">
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#7a7a7a] hover:text-[#1d1d1f] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ke Dashboard Anggota</span>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar (Logout)</span>
            </button>
          </div>
        </aside>

        {/* AREA KONTEN UTAMA */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </Refine>
  );
}