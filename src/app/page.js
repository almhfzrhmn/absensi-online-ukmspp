import Link from "next/link";
import GlobalNavbar from "@/src/components/GlobalNavbar";
import SubNavbar from "@/src/components/SubNavbar";
import Footer from "@/src/components/Footer";
import AttendanceSimulator from "@/src/components/AttendanceSimulator";
import NPMCheckerCard from "@/src/components/NPMCheckerCard";
import {
  Shield,
  MapPin,
  Clock,
  FileSpreadsheet,
  AlertOctagon,
  Users,
  CheckCircle,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  BadgeAlert,
  ChevronRight,
  Smartphone,
  Flame,
} from "lucide-react";

export default function Home() {
  const sampleAgendas = [
    {
      id: "agd-1",
      title: "Latihan Rutin Tari Ratoh Jaroe",
      category: "Seni Tari",
      time: "Hari ini • 08:00 - 11:30 WIB",
      location: "Gelanggang Mahasiswa USK",
      radius: "200 meter",
      status: "Berlangsung",
      statusColor: "emerald",
    },
    {
      id: "agd-2",
      title: "Workshop Aransemen Perkusi Rapa'i",
      category: "Seni Musik",
      time: "Besok • 14:00 - 17:00 WIB",
      location: "Sanggar Seni Seulaweuet",
      radius: "200 meter",
      status: "Mendatang",
      statusColor: "blue",
    },
    {
      id: "agd-3",
      title: "Rapat Pleno Persiapan Milad UKM SPP",
      category: "Organisasi",
      time: "Sabtu • 09:00 - 12:00 WIB",
      location: "Ruang Rapat Gelanggang USK",
      radius: "200 meter",
      status: "Mendatang",
      statusColor: "blue",
    },
    {
      id: "agd-4",
      title: "Gladi Bersih Pagelaran Seni Aceh",
      category: "Kesenian",
      time: "28 Sep 2026 • Selesai",
      location: "AAC Dayan Dawood USK",
      radius: "200 meter",
      status: "Selesai",
      statusColor: "zinc",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Global Navigation Bar (Black 44px) */}
      <GlobalNavbar />

      {/* 2. Sub Navigation Bar (Frosted 52px) */}
      <SubNavbar />

      <main className="flex-1">
        {/* =========================================================================
            HERO SECTION (Light Product Tile per DESIGN.md)
           ========================================================================= */}
        <section className="pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            
            {/* Pill Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f7] border border-[#e5e5ea] text-[#1d1d1f] text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#0C98F4]"></span>
              <span>Unit Kegiatan Mahasiswa Seni & Budaya USK</span>
              <ChevronRight className="w-3 h-3 text-[#7a7a7a]" />
            </div>

            {/* Display Heading - 56px scale down on mobile */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1d1d1f] leading-[1.08] mb-5">
              Presensi Terpadu. <br className="hidden sm:inline" />
              <span className="text-[#0C98F4]">Valid, Presisi, Terpusat.</span>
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
            <AttendanceSimulator />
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
                Sesuai aturan PRD (BR-01), akun absensi hanya dapat diaktivasi apabila NPM Anda telah terverifikasi dalam Data Master kepengurusan Sekretaris Umum.
              </p>
            </div>

            {/* Interactive Master Data Checker */}
            <NPMCheckerCard />

            {/* 3 Keuntungan Data Master */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
              <div className="apple-card p-6 bg-white rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#0C98F4]/10 text-[#0C98F4] flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#1d1d1f] mb-1">
                  Pencegahan Akun Palsu
                </h4>
                <p className="text-xs text-[#7a7a7a] leading-relaxed">
                  Tidak ada pihak luar yang dapat mendaftar sembarangan. Setiap akun terhubung 1:1 dengan riwayat keanggotaan sah.
                </p>
              </div>

              <div className="apple-card p-6 bg-white rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#0C98F4]/10 text-[#0C98F4] flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#1d1d1f] mb-1">
                  Nomor Unik Otomatis
                </h4>
                <p className="text-xs text-[#7a7a7a] leading-relaxed">
                  Anggota Muda secara otomatis mendapatkan Nomor Unik berbasis algoritma 4 digit awal + 2 digit akhir NPM USK.
                </p>
              </div>

              <div className="apple-card p-6 bg-white rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#0C98F4]/10 text-[#0C98F4] flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#1d1d1f] mb-1">
                  Histori Lulusan & Alumni
                </h4>
                <p className="text-xs text-[#7a7a7a] leading-relaxed">
                  Data kehadiran dan kontribusi tetap tersimpan utuh meskipun status anggota beralih menjadi Alumni atau Nonaktif.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 2: CORE CAPABILITIES BENTO (Canvas Surface #ffffff)
           ========================================================================= */}
        <section id="fitur" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0C98F4] block mb-2">
              Fitur Lengkap
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f]">
              Dirancang Khusus untuk Standar Operasional UKM
            </h2>
            <p className="text-xs sm:text-sm text-[#7a7a7a] mt-2">
              Menghilangkan hambatan pencatatan manual, meminimalisir human error, dan memberikan transparansi penuh.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            
            {/* Bento 1: Geofencing 200m */}
            <div className="md:col-span-2 apple-card p-7 sm:p-9 bg-white rounded-3xl flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0C98F4] text-xs font-medium mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Geofencing Radius 200 Meter</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#1d1d1f] mb-2">
                  Presensi Tervalidasi Waktu dan Koordinat Lokasi
                </h3>
                <p className="text-xs sm:text-sm text-[#7a7a7a] leading-relaxed max-w-lg mb-6">
                  Setiap agenda kegiatan dilengkapi koordinat GPS pusat dan radius toleransi 200m. Server Next.js memvalidasi jarak secara aman untuk mencegah titip absen atau manipulasi data.
                </p>
              </div>

              {/* Visual Mini Map Radar */}
              <div className="p-4 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0C98F4] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    200m
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1d1d1f]">Pusat: Gelanggang Mahasiswa USK</p>
                    <p className="text-[11px] text-[#7a7a7a] font-mono">5.5483° N, 95.3238° E • Radius Aman</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Validasi Server-Side
                </span>
              </div>
            </div>

            {/* Bento 2: Smart Leave & Izin Tracker */}
            <div className="apple-card p-7 sm:p-9 bg-white rounded-3xl flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-medium mb-4">
                  <AlertOctagon className="w-3.5 h-3.5" />
                  <span>Batas Izin Bulanan (Maks 3x)</span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#1d1d1f] mb-2">
                  Indikator Izin & Kedisiplinan
                </h3>
                <p className="text-xs text-[#7a7a7a] leading-relaxed mb-6">
                  Sistem otomatis menghitung jumlah izin per bulan kalender dengan indikator visual: Aman (0-1), Perhatian (2), dan Peringatan Batas Izin (3).
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#f0f0f0]">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#7a7a7a]">0–1 Izin</span>
                  <span className="font-semibold text-emerald-600">Aman</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#7a7a7a]">2 Izin</span>
                  <span className="font-semibold text-amber-600">Perhatian</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#7a7a7a]">3 Izin</span>
                  <span className="font-semibold text-red-600">Batas Tercapai (SP)</span>
                </div>
              </div>
            </div>

            {/* Bento 3: Pengumuman & Surat Peringatan */}
            <div className="apple-card p-7 sm:p-9 bg-white rounded-3xl flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-xs font-medium mb-4">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Komunikasi Resmi</span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#1d1d1f] mb-2">
                  Pengumuman & Surat Peringatan (SP)
                </h3>
                <p className="text-xs text-[#7a7a7a] leading-relaxed">
                  Admin dapat menyiarkan pengumuman resmi serta menerbitkan SP secara personal dan terenkripsi langsung ke dashboard anggota yang bersangkutan.
                </p>
              </div>
              <div className="mt-4 p-3 rounded-xl bg-[#f5f5f7] border border-[#e5e5ea] text-[11px] text-[#555555]">
                🔒 Dokumen SP terlindungi hak akses individu.
              </div>
            </div>

            {/* Bento 4: Rekapitulasi Otomatis & Ekspor Excel */}
            <div className="md:col-span-2 apple-card p-7 sm:p-9 bg-white rounded-3xl flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium mb-4">
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Efisiensi Sekretariat</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#1d1d1f] mb-2">
                  Rekapitulasi Sekum Sekali Klik & Ekspor Excel
                </h3>
                <p className="text-xs sm:text-sm text-[#7a7a7a] leading-relaxed max-w-lg mb-6">
                  Laporan kehadiran per periode, bidang seni, status keanggotaan, dan agenda kegiatan siap diunduh langsung ke format Microsoft Excel (.xlsx) untuk LPJ kepengurusan.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-[#f5f5f7]">
                  <span className="text-[10px] text-[#7a7a7a] block">Status</span>
                  <span className="font-semibold text-emerald-600 text-sm">Hadir</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f5f5f7]">
                  <span className="text-[10px] text-[#7a7a7a] block">Status</span>
                  <span className="font-semibold text-blue-600 text-sm">Izin Resmi</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f5f5f7]">
                  <span className="text-[10px] text-[#7a7a7a] block">Status</span>
                  <span className="font-semibold text-amber-600 text-sm">Sakit</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f5f5f7]">
                  <span className="text-[10px] text-[#7a7a7a] block">Status</span>
                  <span className="font-semibold text-red-600 text-sm">Absen</span>
                </div>
              </div>
            </div>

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
              {sampleAgendas.map((item) => (
                <div
                  key={item.id}
                  className="apple-card p-5 bg-white rounded-2xl flex flex-col justify-between hover:border-[#0C98F4] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f0f0f0] text-[#555555]">
                        {item.category}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          item.status === "Berlangsung"
                            ? "bg-emerald-100 text-emerald-800"
                            : item.status === "Mendatang"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h4 className="font-semibold text-sm text-[#1d1d1f] mb-2 leading-snug">
                      {item.title}
                    </h4>
                  </div>

                  <div className="pt-4 border-t border-[#f0f0f0] space-y-1.5 text-[11px] text-[#7a7a7a]">
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-[#0C98F4] shrink-0" />
                      <span>{item.time}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 4: ATURAN KEANGGOTAAN (Canvas Surface #ffffff)
           ========================================================================= */}
        <section id="geolokasi" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0C98F4] block mb-2">
              Struktur Organisasi
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f]">
              Klasifikasi Jenis & Status Anggota
            </h2>
            <p className="text-xs sm:text-sm text-[#7a7a7a] mt-2">
              Sistem membedakan hak akses dan identitas keanggotaan berdasarkan data master resmi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            
            {/* Card 1: Anggota Tetap */}
            <div className="apple-card p-6 sm:p-8 bg-white rounded-3xl border border-[#e5e5ea]">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0C98F4] text-xs font-semibold">
                  Anggota Tetap
                </span>
                <span className="text-xs text-[#7a7a7a] font-mono">Format: SPP-YYYY-XXX</span>
              </div>
              <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2">
                Nomor Anggota Resmi
              </h3>
              <p className="text-xs text-[#7a7a7a] leading-relaxed mb-4">
                Diberikan kepada anggota yang telah lulus pengkaderan dan disahkan dalam musyawarah kepengurusan UKM SPP USK.
              </p>
              <ul className="space-y-2 text-xs text-[#555555]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0C98F4] shrink-0" />
                  <span>Memiliki hak penuh melakukan presensi pada agenda aktif</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0C98F4] shrink-0" />
                  <span>Akses riwayat kehadiran komprehensif</span>
                </li>
              </ul>
            </div>

            {/* Card 2: Anggota Muda */}
            <div className="apple-card p-6 sm:p-8 bg-white rounded-3xl border border-[#e5e5ea]">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  Anggota Muda
                </span>
                <span className="text-xs text-[#7a7a7a] font-mono">Auto Formula NPM</span>
              </div>
              <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2">
                Nomor Unik Otomatis
              </h3>
              <p className="text-xs text-[#7a7a7a] leading-relaxed mb-4">
                Dibuat otomatis oleh sistem saat validasi NPM menggunakan 4 digit awal + 2 digit akhir NPM mahasiswa.
              </p>
              <ul className="space-y-2 text-xs text-[#555555]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Contoh: NPM 2308107010045 → Nomor Unik: 230845</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Dapat melakukan absensi latihan dan kegiatan pembinaan</span>
                </li>
              </ul>
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 5: EDITORIAL DARK TILE CTA (Near-black #272729 per DESIGN.md)
           ========================================================================= */}
        <section className="bg-[#272729] text-white py-16 sm:py-24">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4DB5F7] block mb-3">
              Mulai Sekarang
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5 leading-[1.1]">
              Siap Menjalankan Presensi Kegiatan UKM SPP?
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto mb-8 leading-relaxed">
              Pastikan NPM Anda telah tercatat pada Sekretaris Umum, aktivasi akun dalam hitungan detik, dan lakukan absensi dengan presisi tinggi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/auth/register"
                className="btn-primary w-full sm:w-auto px-8 py-3.5 text-sm font-semibold shadow-md min-h-[44px]"
              >
                Aktivasi Akun Sekarang
              </Link>
              <Link
                href="/auth/login"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors min-h-[44px] flex items-center justify-center"
              >
                Masuk ke Portal
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 3. Footer (Parchment 64px) */}
      <Footer />
    </div>
  );
}
