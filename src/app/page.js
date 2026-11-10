import Link from "next/link";
import GlobalNavbar from "@/src/components/GlobalNavbar";
import SubNavbar from "@/src/components/SubNavbar";
import Footer from "@/src/components/Footer";
import AttendanceCard from "../components/AttendanceCard";
import NPMCheckerCard from "@/src/components/NPMCheckerCard";
import {
  ArrowRight,
} from "lucide-react";

export default function Home() {
  
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Global Navigation Bar (Black 44px) */}
      <GlobalNavbar />

      {/* 2. Sub Navigation Bar (Frosted 52px) */}
      <SubNavbar />

      <main className="flex-1">
        {/* =========================================================================
            HERO SECTION
           ========================================================================= */}
        <section className="pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            
            {/* Pill Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f7] border border-[#e5e5ea] text-[#1d1d1f] text-xs font-medium mb-6">
            </div>

            {/* Display Heading - 56px scale down on mobile */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1d1d1f] leading-[1.08] mb-5">
              Absensi Online<br className="hidden sm:inline" />
              <span className="text-[#0C98F4]">UKM Seni Putroe Phang USK</span>
            </h1>

            {/* Restrained Lead Paragraph */}
            <p className="text-base sm:text-lg text-[#7a7a7a] font-normal leading-relaxed max-w-2xl mx-auto mb-8">
              Sistem presensi resmi anggota UKM SPP / PP USK berbasis validasi data master, geofencing lokasi radius 200 meter, dan rekapitulasi kehadiran otomatis tanpa dokumen manual.
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/auth/register"
                className="btn-primary w-full sm:w-auto px-7 py-3 text-sm font-semibold shadow-sm min-h-[44px]"
              >
                Aktivasi Akun Anggota
              </Link>
              <Link
                href="/auth/login"
                className="btn-secondary w-full sm:w-auto px-7 py-3 text-sm font-semibold min-h-[44px]"
              >
                Masuk ke Portal
              </Link>
            </div>
          </div>

          {/* Product Simulator Showcase */}
          <div className="mt-8 sm:mt-12">
            <AttendanceCard />
          </div>
        </section>


        {/* =========================================================================
            SECTION 1: MASTER DATA VERIFICATION (Parchment Surface #f5f5f7)
           ========================================================================= */}
        <section id="keanggotaan" className="bg-[#f5f5f7] py-16 sm:py-24 border-y border-[#e5e5ea]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0C98F4] block mb-2">
                Integritas Organisasi
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f]">
                Hanya Anggota Terdaftar yang Memiliki Akses
              </h2>
              <p className="text-xs sm:text-sm text-[#7a7a7a] mt-2">
                Akun hanya dapat diaktivasi jika NPM terdaftar di Data Anggota UKM S-PP
              </p>
            </div>

            {/* Interactive Master Data Checker */}
            <NPMCheckerCard />

            
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: AGENDA KEGIATAN PREVIEW (Parchment Surface #f5f5f7)
           ========================================================================= */}
        <section id="agenda" className="bg-[#f5f5f7] py-16 sm:py-24 border-y border-[#e5e5ea]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0C98F4] block mb-2">
                  Jadwal & Presensi
                </span>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f]">
                  Agenda Kegiatan Terjadwal
                </h2>
                <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
                  Presensi hanya dibuka pada rentang waktu aktif agenda dan berada dalam radius lokasi.
                </p>
              </div>
              <Link
                href="/auth/login"
                className="btn-primary text-xs px-5 py-2.5 min-h-[40px] shadow-sm self-start md:self-auto"
              >
                <span>Masuk untuk Presensi</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>

            {/* Agenda Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              
            </div>
          </div>
        </section>

      </main>

      {/* 3. Footer (Parchment 64px) */}
      <Footer />
    </div>
  );
}
