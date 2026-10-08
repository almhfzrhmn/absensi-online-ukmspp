"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { Sparkles, ArrowRight, UserCheck } from "lucide-react";

export default function SubNavbar() {
  const { user } = useAuth();

  return (
    <div className="sticky top-[44px] z-40 h-[52px] bg-[#f5f5f7]/85 backdrop-blur-xl border-b border-[#e5e5ea] flex items-center">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Organization Title */}
        <div className="flex items-center gap-2.5">
          <span className="font-semibold text-sm sm:text-base text-[#1d1d1f] tracking-tight">
            Portal Presensi UKM
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
            Server Aktif (USK)
          </span>
        </div>

        {/* Right: Quick CTA / Status */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs text-[#7a7a7a]">
                Halo, <strong className="text-[#1d1d1f] font-medium">{user.nama.split(" ")[0]}</strong>
              </span>
              <Link
                href="/dashboard"
                className="btn-primary text-xs px-3.5 py-1.5 min-h-[36px] flex items-center gap-1.5 shadow-sm"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Buka Dashboard</span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth/login"
                className="text-xs font-medium text-[#1d1d1f] hover:text-[#0C98F4] px-2.5 py-1.5 transition-colors"
              >
                Masuk
              </Link>
              <Link
                href="/auth/register"
                className="btn-primary text-xs px-3.5 py-1.5 min-h-[36px] flex items-center gap-1 shadow-sm text-white"
              >
                <span>Aktivasi</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
