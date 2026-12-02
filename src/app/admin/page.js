"use client";

import { useList } from "@refinedev/core";
import Link from "next/link";
import {
  Users,
  Calendar,
  FileSpreadsheet,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function AdminDashboardPage() {
  // Mengambil ringkasan dari 3 tabel via Refine useList
  const {
    result: anggotaData,
    query: { isLoading: loadingAnggota },
  } = useList({
    resource: "anggota",
    pagination: { pageSize: 1 },
  });

  const {
    result: agendaData,
    query: { isLoading: loadingAgenda },
  } = useList({
    resource: "agenda",
    pagination: { pageSize: 1 },
  });

  const {
    result: absensiData,
    query: { isLoading: loadingAbsensi },
  } = useList({
    resource: "absensi",
    sorters: [{ field: "waktu_absensi", order: "desc" }],
    pagination: { pageSize: 5 },
    meta: { select: "*, anggota(nama)" },
  });

  const totalAnggota = anggotaData?.total ?? 0;
  const totalAgenda = agendaData?.total ?? 0;
  const totalAbsensi = absensiData?.total ?? 0;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-200">
      {/* Header Halaman */}
      <div>
        <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Ringkasan Eksekutif</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
          Dashboard Sekretariat Umum
        </h1>
        <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
          Pantau statistik anggota, status kegiatan, dan data presensi secara real-time.
        </p>
      </div>

      {/* 3 Kartu Metrik Utama (KPI) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Metrik 1: Anggota */}
        <div className="apple-card p-6 bg-white border border-[#e5e5ea] rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0C98F4] flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-[#7a7a7a] font-medium">Total Anggota Buku Induk</span>
            <h3 className="text-2xl font-bold text-[#1d1d1f] tracking-tight mt-0.5">
              {loadingAnggota ? "..." : totalAnggota}
            </h3>
          </div>
          <Link
            href="/admin/anggota"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C98F4] hover:underline pt-1"
          >
            <span>Kelola data anggota</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Metrik 2: Agenda */}
        <div className="apple-card p-6 bg-white border border-[#e5e5ea] rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-[#7a7a7a] font-medium">Agenda Kegiatan</span>
            <h3 className="text-2xl font-bold text-[#1d1d1f] tracking-tight mt-0.5">
              {loadingAgenda ? "..." : totalAgenda}
            </h3>
          </div>
          <Link
            href="/admin/agenda"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline pt-1"
          >
            <span>Lihat jadwal agenda</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Metrik 3: Absensi */}
        <div className="apple-card p-6 bg-white border border-[#e5e5ea] rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-[#7a7a7a] font-medium">Total Catatan Presensi</span>
            <h3 className="text-2xl font-bold text-[#1d1d1f] tracking-tight mt-0.5">
              {loadingAbsensi ? "..." : totalAbsensi}
            </h3>
          </div>
          <Link
            href="/admin/absensi"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:underline pt-1"
          >
            <span>Rekap & export Excel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Aksi Cepat (Quick Actions) */}
      <div className="apple-card p-6 bg-white border border-[#e5e5ea] rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#1d1d1f]">
            Menu Cepat Sekretariat
          </h3>
          <p className="text-xs text-[#7a7a7a] mt-0.5">
            Akses langsung fungsi manajemen utama tanpa berpindah-pindah menu.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/absensi"
            className="btn-primary py-2.5 px-4 text-xs font-semibold flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Rekap & Export Excel</span>
          </Link>
          <Link
            href="/admin/agenda/create"
            className="py-2.5 px-4 text-xs font-semibold bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] rounded-full border border-[#e5e5ea] transition-colors"
          >
            + Buat Agenda Baru
          </Link>
        </div>
      </div>

      {/* Tabel 5 Aktivitas Presensi Terbaru */}
      <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#1d1d1f]">
            Presensi Masuk Terbaru
          </h3>
          <Link
            href="/admin/absensi"
            className="text-xs font-semibold text-[#0C98F4] hover:underline"
          >
            Lihat semua data
          </Link>
        </div>

        {loadingAbsensi ? (
          <p className="text-xs text-[#7a7a7a] py-6 text-center">Memuat riwayat presensi...</p>
        ) : (absensiData?.data?.length ?? 0) === 0 ? (
          <div className="p-8 text-center bg-[#f5f5f7] rounded-2xl">
            <Clock className="w-8 h-8 text-[#7a7a7a] mx-auto opacity-40 mb-2" />
            <p className="text-xs text-[#7a7a7a]">Belum ada aktivitas presensi yang tercatat.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#e5e5ea] text-[#7a7a7a] font-medium">
                  <th className="pb-3">Nama Anggota</th>
                  <th className="pb-3">Waktu Presensi</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Status Lokasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]/60">
                {absensiData?.data?.map((item) => (
                  <tr key={item.id_absensi} className="hover:bg-[#f5f5f7]/50">
                    <td className="py-3 font-medium text-[#1d1d1f]">
                      {item.anggota?.nama ?? "Nama tidak tersedia"}
                    </td>
                    <td className="py-3 text-[#555555]">
                      {new Date(item.waktu_absensi).toLocaleString("id-ID", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })} WIB
                    </td>
                    <td className="py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        item.status_kehadiran === "Hadir"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status_kehadiran === "Izin"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}>
                        {item.status_kehadiran}
                      </span>
                    </td>
                    <td className="py-3 text-[#555555]">
                      {item.latitude_absen ? (
                        <span className="flex items-center gap-1 text-emerald-600">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>GPS Valid</span>
                        </span>
                      ) : (
                        <span className="text-[#7a7a7a]">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}