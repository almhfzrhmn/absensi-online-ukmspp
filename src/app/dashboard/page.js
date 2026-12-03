"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import SubNavbar from "@/src/components/SubNavbar";
import Footer from "@/src/components/Footer";
import AttendanceCard from "@/src/components/AttendanceCard";
import {
  User,
  Clock,
  Bell,
  CheckCircle2,
  LogOut,
  Navigation,
  ArrowRight,
} from "lucide-react";

const STATUS_STYLE = {
  Hadir: "bg-emerald-100 text-emerald-800",
  Izin: "bg-blue-100 text-blue-800",
  Sakit: "bg-amber-100 text-amber-800",
  Absen: "bg-red-100 text-red-800",
};

function formatWaktu(iso) {
  if (!iso) return "-";
  return `${new Date(iso).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  })} WIB`;
}

function keteranganRiwayat(item) {
  return item.jarak_meter != null ? `${item.jarak_meter}m dari pusat` : item.status_kehadiran;
}

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("presensi"); // 'presensi' | 'riwayat' | 'pengumuman' | 'profil'
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [history, setHistory] = useState([]);
  const [leaveSummary,setLeaveSummary] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0); // dinaikkan setelah absen berhasil → refetch

  // Guard: lempar ke login kalau tidak ada user
  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  // Ambil riwayat + indikator izin dari GET /api/attendance
  useEffect(() => {
    if (!user) return;

    let ignore = false;

    (async () => {
      try {
        const res = await fetch("/api/attendance");
        const body = await res.json();

        if (!res.ok || !body.success) {
          throw new Error(
            body.message || "Gagal mengambil data riwayat kehadiran"
          );
        }

        if (!ignore) {
          setHistory(body.data.history);
          setLeaveSummary(body.data.leave_summary);
          setErrorMsg(null);
        }
      } catch (error) {
        if (!ignore) setErrorMsg(error.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [user, refreshKey]);

  useEffect(() => {
    if (!user) return;
    let ignore = false;

    (async () => {
      try {
        const res = await fetch("/api/pengumuman");
        const body = await res.json();
        if (res.ok && body.success && !ignore) {
          setAnnouncements(body.data || []);
        }
      } catch {
        // Kegagalan pengumuman tidak memblokir fitur presensi utama
      } finally {
        if (!ignore) setLoadingAnnouncements(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f7]">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-3 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-xs font-medium text-[#7a7a7a]">Memuat profil anggota...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  // Indikator izin dinamis dari GET /api/attendance (0-1 Aman, 2 Perhatian, 3+ Batas)
  const leaveCount = leaveSummary?.jumlah ?? 0;
  const leaveLimit = leaveSummary?.batas ?? 3;

  const leaveIndicator = 
    leaveCount <=1
      ? {label : "Aman", color : "emerald", desc : `${leaveCount} / ${leaveLimit} Izin Bulan ini`}
      : leaveCount === 2
      ? {label : "Perhatian", color :"amber", desc : `${leaveCount} / ${leaveLimit} Izin Bulan Ini (Mendekati Batas)`}
      : {label : "Batas Tercapai", color : "red", desc : `${leaveCount} / ${leaveLimit} Izin Bulan Ini (Batas Tercapai)`};

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <SubNavbar />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* User Greeting & Membership Hero Card */}
        <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* User Details */}
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0C98F4]/10 text-[#0C98F4] flex items-center justify-center font-bold text-xl shrink-0">
                {user.nama.charAt(0)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] tracking-tight">
                    {user.nama}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0C98F4] text-white text-[11px] font-semibold">
                    Anggota {user.jenis_anggota}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      user.status_keanggotaan === "Aktif"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    Status: {user.status_keanggotaan}
                  </span>
                </div>
                <p className="text-xs text-[#7a7a7a] flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>NPM: <strong className="font-mono text-[#1d1d1f]">{user.npm}</strong></span>
                  <span>•</span>
                  <span>
                    {user.jenis_anggota === "Tetap" ? "No. Anggota: " : "No. Unik: "}
                    <strong className="font-mono text-[#0C98F4]">
                      {user.nomor_anggota || user.nomor_unik}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>{user.fakultas} ({user.jurusan})</span>
                </p>
              </div>
            </div>

            {/* Leave Tracker Status Badge */}
            <div className="p-4 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] flex items-center gap-4 shrink-0">
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#7a7a7a] uppercase font-semibold tracking-wider block">
                  Indikator Izin Bulanan
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      leaveIndicator.color === "emerald"
                        ? "bg-emerald-500"
                        : leaveIndicator.color === "amber"
                        ? "bg-amber-500"
                        : "bg-red-500"
                    }`}
                  ></span>
                  <span className="font-bold text-sm text-[#1d1d1f]">
                    {leaveIndicator.label}
                  </span>
                </div>
                <span className="text-[11px] text-[#7a7a7a] block">{leaveIndicator.desc}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white border border-[#e5e5ea] flex items-center justify-center font-bold text-sm text-[#1d1d1f]">
                {leaveCount} / {leaveLimit}
              </div>
            </div>

          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {[
            { key: "presensi", label: "Presensi Lokasi (Aktif)", icon: Navigation },
            { key: "riwayat", label: "Riwayat Kehadiran", icon: Clock },
            { key: "pengumuman", label: "Pengumuman Resmi", icon: Bell },
            { key: "profil", label: "Data Keanggotaan", icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all shrink-0 min-h-[44px] ${
                  isActive
                    ? "bg-[#1d1d1f] text-white shadow-sm"
                    : "bg-white text-[#555555] hover:bg-[#e5e5ea] border border-[#e5e5ea]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Presensi Lokasi */}
        {activeTab === "presensi" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Live Interactive Attendance Component */}
            <div className="lg:col-span-2 space-y-6">
              <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider">
                    <Navigation className="w-4 h-4" />
                    <span>Presensi Kegiatan Hari Ini</span>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">

                    {/* TODO : BUAT JUMLAH AGENDA AKTIF  */}

                  </span>
                </div>

                <AttendanceCard onSuccess={() => setRefreshKey((k) => k + 1)} />
              </div>
            </div>

            {/* Side Info */}
            <div className="space-y-6">
              <div className="apple-card p-6 bg-white border border-[#e5e5ea] rounded-3xl">
                <h3 className="font-semibold text-base text-[#1d1d1f] mb-3">
                  Ketentuan Presensi UKM
                </h3>
                <ul className="space-y-2.5 text-xs text-[#555555]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Presensi hanya dibuka pada jam agenda yang ditentukan.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Wajib berada dalam radius 200m dari koordinat lokasi kegiatan.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Satu anggota hanya dapat melakukan 1x presensi per agenda.</span>
                  </li>
                </ul>
              </div>

              <div className="apple-card p-6 bg-white border border-[#e5e5ea] rounded-3xl">
                <h3 className="font-semibold text-base text-[#1d1d1f] mb-2">
                  Bantuan Sekretaris Umum
                </h3>
                <p className="text-xs text-[#7a7a7a] leading-relaxed mb-4">
                  Mengalami kendala GPS atau perbaikan kehadiran? Hubungi Sekum di Sekretariat Gelanggang USK.
                </p>
                <a
                  href="mailto:sekum.ukmspp@usk.ac.id"
                  className="btn-secondary w-full py-2.5 text-xs font-semibold flex items-center justify-center min-h-[40px]"
                >
                  Hubungi Sekum via Email
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Riwayat Kehadiran */}
        {activeTab === "riwayat" && (
          <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl">
            <h3 className="text-lg font-semibold text-[#1d1d1f] mb-4">
              Riwayat Kehadiran Pribadi
            </h3>

            {isLoading && (
              <p className="text-xs text-[#7a7a7a]">Memuat riwayat kehadiran...</p>
            )}

            {errorMsg && (
              <div className="mb-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                {errorMsg}
              </div>
            )}

            {!isLoading && !errorMsg && history.length === 0 && (
              <p className="text-xs text-[#7a7a7a]">Belum ada riwayat kehadiran.</p>
            )}

            <div className="divide-y divide-[#f0f0f0]">
              {history.map((item) => (
                <div key={item.id_absensi} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-sm text-[#1d1d1f]">{item.nama_kegiatan}</h4>
                    <p className="text-xs text-[#7a7a7a] mt-0.5">
                      {formatWaktu(item.waktu_absensi)} • {keteranganRiwayat(item)}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      STATUS_STYLE[item.status_kehadiran] || "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {item.status_kehadiran}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Pengumuman */}
        {activeTab === "pengumuman" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-semibold text-[#1d1d1f]">
                Pengumuman Terbaru ({announcements.length})
              </h3>
              <Link
                href="/announcement"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C98F4] hover:underline"
              >
                <span>Buka Halaman Pengumuman</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loadingAnnouncements ? (
              <div className="apple-card p-8 bg-white border border-[#e5e5ea] rounded-3xl text-xs text-[#7a7a7a]">
                Memuat pengumuman...
              </div>
            ) : announcements.length === 0 ? (
              <div className="apple-card p-8 bg-white border border-[#e5e5ea] rounded-3xl text-xs text-[#7a7a7a]">
                Belum ada pengumuman resmi dari pengurus.
              </div>
            ) : (
              announcements.map((ann) => (
                <Link
                  key={ann.id_pengumuman}
                  href={`/announcement/${ann.id_pengumuman}`}
                  className="block apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl hover:border-[#0C98F4]/40 transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-[#0C98F4]">
                      Sekretaris Umum UKM SPP
                    </span>
                    <span className="text-xs text-[#7a7a7a]">
                      {formatWaktu(ann.created_at)}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#1d1d1f] group-hover:text-[#0C98F4] transition-colors mb-2">
                    {ann.judul}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed line-clamp-3">
                    {ann.isi_pengumuman}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0C98F4]">
                    <span>Baca selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))
            )}
          </div>
        )}

        {/* Tab 4: Profil Lengkap */}
        {activeTab === "profil" && (
          <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl max-w-2xl">
            <h3 className="text-lg font-semibold text-[#1d1d1f] mb-4">
              Data Master Anggota
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#f5f5f7]">
                <span className="text-[#7a7a7a] block text-[10px]">Nama Lengkap</span>
                <span className="font-semibold text-sm text-[#1d1d1f]">{user.nama}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f5f5f7]">
                <span className="text-[#7a7a7a] block text-[10px]">NPM USK</span>
                <span className="font-semibold text-sm font-mono text-[#1d1d1f]">{user.npm}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f5f5f7]">
                <span className="text-[#7a7a7a] block text-[10px]">Jenis Keanggotaan</span>
                <span className="font-semibold text-sm text-[#0C98F4]">Anggota {user.jenis_anggota}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f5f5f7]">
                <span className="text-[#7a7a7a] block text-[10px]">
                  {user.jenis_anggota === "Tetap" ? "Nomor Anggota" : "Nomor Unik"}
                </span>
                <span className="font-semibold text-sm font-mono text-[#1d1d1f]">
                  {user.nomor_anggota || user.nomor_unik}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f5f5f7]">
                <span className="text-[#7a7a7a] block text-[10px]">Fakultas & Jurusan</span>
                <span className="font-semibold text-sm text-[#1d1d1f]">{user.fakultas} - {user.jurusan}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#f5f5f7]">
                <span className="text-[#7a7a7a] block text-[10px]">Bidang Kesenian</span>
                <span className="font-semibold text-sm text-[#1d1d1f]">{user.bidang_diambil || "-"}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#f0f0f0] flex justify-end">
              <button
                onClick={logout}
                className="btn-secondary text-red-600 border-red-200 hover:bg-red-50 text-xs px-5 py-2.5 min-h-[40px] flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar Akun</span>
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
