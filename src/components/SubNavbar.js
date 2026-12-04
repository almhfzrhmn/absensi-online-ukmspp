"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { ArrowRight, LogOut } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

export default function SubNavbar() {
  const { user, logout } = useAuth();

  return (
    <div className="sticky top-0 z-40 h-[52px] bg-[#f5f5f7]/85 backdrop-blur-xl border-b border-[#e5e5ea] flex items-center">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Organization Title */}
        <div className="flex items-center gap-2.5">
          {/* <span className="font-semibold text-sm sm:text-base text-[#1d1d1f] tracking-tight">
            Portal Presensi UKM
          </span> */}
          <a
            href=""
          >
            <Image
              src="/img/logo-pp.jpeg"
              alt="Logo PP"
              width={40}
              height={40}
              className="cursor-pointer"
              priority
            />
          </a>
        </div>

        {/* Right: Quick CTA / Status */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs text-[#7a7a7a]">
                Halo,{" "}
                <strong className="text-[#1d1d1f] font-medium">
                  {user.nama.split(" ")[0]}
                </strong>
              </span>
              <button
                onClick={logout}
                aria-label="Keluar dari akun"
                className="group flex min-h-9 items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 text-xs font-semibold text-rose-700 shadow-sm transition-all duration-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 active:scale-95"
              >
                <LogOut className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                <span>Keluar</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <a
                href="/auth/login"
                className={buttonVariants({
                  variant: "secondary",
                  size: "sm",
                  className: "btn-secondary hover:scale-110",
                })}
              >
                Masuk
              </a>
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
