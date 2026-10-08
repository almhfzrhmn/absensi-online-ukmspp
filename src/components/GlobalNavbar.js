"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import { Shield, User, Menu, X, ArrowRight, LogOut, CheckCircle2 } from "lucide-react";

export default function GlobalNavbar() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Global Black Bar - 44px height per DESIGN.md */}
      <header className="bg-[#000000] text-white sticky top-0 z-50 h-[44px] flex items-center border-b border-[#272729]/60">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs tracking-tight">
          
          {/* Brand Left */}
          <Link
            href="/"
            className="flex items-center gap-2 text-white/90 hover:text-white transition-opacity font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-[#0C98F4] animate-pulse"></span>
            <span className="font-semibold tracking-wider text-[11px] uppercase">UKM SPP / PP USK</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-white/60 font-normal">Sistem Absensi Online</span>
          </Link>

          {/* Center Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-white/70">
            <a href="#fitur" className="hover:text-white transition-colors">
              Fitur Sistem
            </a>
            <a href="#geolokasi" className="hover:text-white transition-colors">
              Geolokasi & Radius
            </a>
            <a href="#agenda" className="hover:text-white transition-colors">
              Agenda Kegiatan
            </a>
            <a href="#keanggotaan" className="hover:text-white transition-colors">
              Aturan Keanggotaan
            </a>
            <a href="#kontak" className="hover:text-white transition-colors">
              Sekretariat
            </a>
          </nav>

          {/* Right Action (Desktop) */}
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white/90 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span className="truncate max-w-[120px]">{user.nama}</span>
                  <span className="text-[10px] uppercase px-1.5 py-0.2 rounded bg-[#0C98F4]/30 text-[#4DB5F7] font-semibold">
                    {user.role === "admin" ? "Sekum" : user.jenis_anggota || "Anggota"}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="text-white/60 hover:text-white transition-colors p-1"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="text-white/80 hover:text-white px-2.5 py-1 text-xs transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-[#0C98F4] text-white px-3 py-1 rounded-full text-xs font-medium hover:bg-[#20A1F5] active:scale-95 transition-all"
                >
                  Aktivasi Akun
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white/80 hover:text-white p-1 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center -mr-2"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[44px] bottom-0 bg-[#000000]/95 backdrop-blur-xl z-50 text-white px-6 py-6 flex flex-col justify-between overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="space-y-6">
            <div className="pb-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <p className="text-xs text-white/50">Unit Kegiatan Mahasiswa</p>
                <p className="text-sm font-semibold text-white">Seni & Budaya USK</p>
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#0C98F4]/20 text-[#4DB5F7] border border-[#0C98F4]/30">
                v1.0 MVP
              </span>
            </div>

            <nav className="flex flex-col space-y-4 text-base font-normal text-white/90">
              <a
                href="#fitur"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#0C98F4] transition-colors flex items-center justify-between"
              >
                <span>Fitur Absensi & Sistem</span>
                <ArrowRight className="w-4 h-4 text-white/40" />
              </a>
              <a
                href="#geolokasi"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#0C98F4] transition-colors flex items-center justify-between"
              >
                <span>Radius Geolokasi (200m)</span>
                <ArrowRight className="w-4 h-4 text-white/40" />
              </a>
              <a
                href="#agenda"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#0C98F4] transition-colors flex items-center justify-between"
              >
                <span>Agenda Kegiatan UKM</span>
                <ArrowRight className="w-4 h-4 text-white/40" />
              </a>
              <a
                href="#keanggotaan"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#0C98F4] transition-colors flex items-center justify-between"
              >
                <span>Status & Nomor Anggota</span>
                <ArrowRight className="w-4 h-4 text-white/40" />
              </a>
              <a
                href="#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#0C98F4] transition-colors flex items-center justify-between"
              >
                <span>Sekretariat & Bantuan</span>
                <ArrowRight className="w-4 h-4 text-white/40" />
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            {user ? (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-white/50">Masuk sebagai:</p>
                  <p className="text-sm font-semibold text-white truncate">{user.nama}</p>
                  <p className="text-xs text-white/60 font-mono mt-0.5">{user.npm} • {user.role === "admin" ? "Sekretaris Umum" : user.jenis_anggota}</p>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full py-3 rounded-full bg-red-500/20 text-red-300 font-medium text-sm flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <LogOut className="w-4 h-4" /> Keluar Akun
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <Link
                  href="/auth/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 rounded-full bg-[#0C98F4] text-white font-medium text-center text-sm active:scale-95 transition-all shadow-md min-h-[44px] flex items-center justify-center"
                >
                  Aktivasi Akun Anggota
                </Link>
                <Link
                  href="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 rounded-full bg-white/10 text-white font-medium text-center text-sm hover:bg-white/15 active:scale-95 transition-all min-h-[44px] flex items-center justify-center"
                >
                  Masuk ke Portal
                </Link>
              </div>
            )}
            <p className="text-[11px] text-center text-white/40 pt-2">
              Universitas Syiah Kuala • UKM Seni & Budaya
            </p>
          </div>
        </div>
      )}
    </>
  );
}
