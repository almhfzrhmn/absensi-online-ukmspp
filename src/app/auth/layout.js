import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";


export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7] text-[#1d1d1f]">
      {/* Top Simple Header */}
      <header className="h-[52px] bg-white/80 backdrop-blur-md border-b border-[#e5e5ea] flex items-center">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-medium text-[#7a7a7a] hover:text-[#1d1d1f] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0C98F4]"></span>
            <span className="font-semibold text-xs tracking-wider uppercase text-[#1d1d1f]">
              UKM SPP / PP USK
            </span>
          </Link>
        </div>
      </header>

      {/* Auth Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md">{children}</div>
      </main>

      {/* Mini Legal Footer */}
      <footer className="py-4 text-center text-[11px] text-[#7a7a7a] border-t border-[#e5e5ea] bg-white/50">
        <p>Sistem Presensi Resmi Unit Kegiatan Mahasiswa Seni & Budaya Universitas Syiah Kuala</p>
      </footer>
    </div>
  );
}
