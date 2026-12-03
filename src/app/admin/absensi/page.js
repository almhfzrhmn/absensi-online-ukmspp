"use client";

import { useTable, useList, useUpdate, useDataProvider } from "@refinedev/core";
import { useState } from "react";
import * as XLSX from "xlsx";
import {
  FileSpreadsheet,
  Filter,
  RotateCcw,
  Download,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  UserCheck,
} from "lucide-react";

const ALLOWED_STATUSES = ["Hadir", "Izin", "Sakit", "Alfa"];

const STATUS_BADGE_STYLES = {
  Hadir: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Izin: "bg-amber-50 text-amber-700 border-amber-200",
  Sakit: "bg-sky-50 text-sky-700 border-sky-200",
  Alfa: "bg-red-50 text-red-700 border-red-200",
};

export default function AdminAbsensiPage() {
  // State filter kombinasi (PB-36)
  const [selectedAgenda, setSelectedAgenda] = useState("");
  const [selectedAnggota, setSelectedAnggota] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // State feedback koreksi & export
  const [updatingId, setUpdatingId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const getDataProvider = useDataProvider();

  // 1. Hook useTable Refine v5 untuk rekap seluruh absensi (PB-35)
  const {
    result: { data: records = [], total: totalRecords = 0 } = {},
    tableQuery: { isLoading, isError, refetch } = {},
    currentPage,
    setCurrentPage,
    pageCount,
    filters,
    setFilters,
  } = useTable({
    resource: "absensi",
    pagination: { pageSize: 15 },
    sorters: {
      initial: [{ field: "waktu_absensi", order: "desc" }],
    },
    meta: {
      select: "*, anggota(nama, npm), agenda(nama_kegiatan)",
    },
  });

  // 2. Ambil daftar agenda & anggota untuk dropdown filter (PB-36)
  const { result: agendaListResult } = useList({
    resource: "agenda",
    pagination: { mode: "off" },
    sorters: [{ field: "jadwal_mulai", order: "desc" }],
  });
  const agendaOptions = agendaListResult?.data || [];

  const { result: anggotaListResult } = useList({
    resource: "anggota",
    pagination: { mode: "off" },
    sorters: [{ field: "nama", order: "asc" }],
  });
  const anggotaOptions = anggotaListResult?.data || [];

  // 3. Hook useUpdate Refine v5 untuk koreksi status kehadiran (PB-37)
  const { mutate: updateAbsensi, isPending: isUpdating } = useUpdate();

  // Terapkan filter kombinasi (PB-36)
  const handleApplyFilter = (e) => {
    e.preventDefault();
    const nextFilters = [];

    if (selectedAgenda) {
      nextFilters.push({ field: "id_agenda", operator: "eq", value: selectedAgenda });
    }
    if (selectedAnggota) {
      nextFilters.push({ field: "id_internal", operator: "eq", value: selectedAnggota });
    }
    if (selectedStatus) {
      nextFilters.push({ field: "status_kehadiran", operator: "eq", value: selectedStatus });
    }
    if (startDate) {
      nextFilters.push({
        field: "waktu_absensi",
        operator: "gte",
        value: `${startDate}T00:00:00+07:00`,
      });
    }
    if (endDate) {
      nextFilters.push({
        field: "waktu_absensi",
        operator: "lte",
        value: `${endDate}T23:59:59+07:00`,
      });
    }

    setFilters(nextFilters, "replace");
    setCurrentPage(1);
  };

  const handleResetFilter = () => {
    setSelectedAgenda("");
    setSelectedAnggota("");
    setSelectedStatus("");
    setStartDate("");
    setEndDate("");
    setFilters([], "replace");
    setCurrentPage(1);
  };

  // Handler koreksi status kehadiran (PB-37)
  const handleStatusChange = (idAbsensi, namaAnggota, currentStatus, newStatus) => {
    if (!newStatus || newStatus === currentStatus) return;
    if (!ALLOWED_STATUSES.includes(newStatus)) {
      setFeedback({ type: "error", message: "Status kehadiran tidak valid." });
      return;
    }

    setUpdatingId(idAbsensi);
    setFeedback(null);

    updateAbsensi(
      {
        resource: "absensi",
        id: idAbsensi,
        values: { status_kehadiran: newStatus },
      },
      {
        onSuccess: () => {
          setUpdatingId(null);
          setFeedback({
            type: "success",
            message: `Status kehadiran ${namaAnggota} berhasil dikoreksi menjadi "${newStatus}".`,
          });
          refetch();
        },
        onError: (err) => {
          setUpdatingId(null);
          setFeedback({
            type: "error",
            message: `Gagal mengoreksi status: ${err?.message || "Terjadi kesalahan"}`,
          });
        },
      }
    );
  };

  // Handler Export Excel sesuai filter aktif (PB-39)
  const handleExportExcel = async () => {
    setIsExporting(true);
    setFeedback(null);

    try {
      const dataProvider = getDataProvider();
      const { data: allFilteredRows } = await dataProvider.getList({
        resource: "absensi",
        pagination: { mode: "off" },
        sorters: [{ field: "waktu_absensi", order: "desc" }],
        filters: filters || [],
        meta: {
          select: "*, anggota(nama, npm), agenda(nama_kegiatan)",
        },
      });

      if (!allFilteredRows || allFilteredRows.length === 0) {
        setFeedback({
          type: "error",
          message: "Tidak ada data absensi pada filter saat ini untuk diekspor.",
        });
        setIsExporting(false);
        return;
      }

      const exportRows = allFilteredRows.map((row, idx) => ({
        No: idx + 1,
        "Nama Anggota": row.anggota?.nama || "-",
        NPM: row.anggota?.npm || "-",
        "Agenda Kegiatan": row.agenda?.nama_kegiatan || "-",
        "Waktu Presensi": row.waktu_absensi
          ? new Date(row.waktu_absensi).toLocaleString("id-ID", {
              dateStyle: "medium",
              timeStyle: "short",
            })
          : "-",
        "Status Kehadiran": row.status_kehadiran || "-",
        Latitude: row.latitude_absen ?? "-",
        Longitude: row.longitude_absen ?? "-",
      }));

      const worksheet = XLSX.utils.json_to_sheet(exportRows);
      worksheet["!cols"] = [
        { wch: 5 },
        { wch: 26 },
        { wch: 16 },
        { wch: 30 },
        { wch: 22 },
        { wch: 18 },
        { wch: 14 },
        { wch: 14 },
      ];

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Rekap Absensi");

      const todayStr = new Date().toISOString().slice(0, 10);
      XLSX.writeFile(workbook, `rekap-absensi-ukmspp-${todayStr}.xlsx`);

      setFeedback({
        type: "success",
        message: `Berhasil mengekspor ${exportRows.length} baris data ke Excel (.xlsx).`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: `Gagal mengekspor Excel: ${err?.message || "Terjadi kesalahan"}`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Presensi & Rekapitulasi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
            Rekap Data Absensi
          </h1>
          <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
            Total catatan sesuai filter: <strong>{totalRecords} presensi</strong>.
          </p>
        </div>

        {/* Tombol Export Excel (PB-39) */}
        <button
          type="button"
          onClick={handleExportExcel}
          disabled={isExporting || isLoading}
          className="btn-primary py-2.5 px-4 text-xs font-semibold flex items-center gap-2 shrink-0 disabled:opacity-50"
        >
          {isExporting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>{isExporting ? "Menyiapkan Excel..." : "Export Excel (.xlsx)"}</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-3.5 px-4 rounded-2xl border text-xs font-medium flex items-center gap-2.5 ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Panel Filter Kombinasi (PB-36) */}
      <form
        onSubmit={handleApplyFilter}
        className="apple-card p-4 sm:p-5 bg-white border border-[#e5e5ea] rounded-2xl space-y-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1d1d1f]">
          <Filter className="w-3.5 h-3.5 text-[#0C98F4]" />
          <span>Filter Rekapitulasi</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Filter Agenda */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#7a7a7a]">Agenda Kegiatan</label>
            <select
              value={selectedAgenda}
              onChange={(e) => setSelectedAgenda(e.target.value)}
              className="apple-input w-full px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
            >
              <option value="">Semua Agenda</option>
              {agendaOptions.map((ag) => (
                <option key={ag.id_agenda} value={ag.id_agenda}>
                  {ag.nama_kegiatan}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Anggota */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#7a7a7a]">Anggota</label>
            <select
              value={selectedAnggota}
              onChange={(e) => setSelectedAnggota(e.target.value)}
              className="apple-input w-full px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
            >
              <option value="">Semua Anggota</option>
              {anggotaOptions.map((m) => (
                <option key={m.id_internal} value={m.id_internal}>
                  {m.nama} ({m.npm})
                </option>
              ))}
            </select>
          </div>

          {/* Filter Status */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#7a7a7a]">Status Kehadiran</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="apple-input w-full px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
            >
              <option value="">Semua Status</option>
              {ALLOWED_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Dari Tanggal */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#7a7a7a]">Dari Tanggal</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="apple-input w-full px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
            />
          </div>

          {/* Filter Sampai Tanggal */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#7a7a7a]">Sampai Tanggal</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="apple-input w-full px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={handleResetFilter}
            className="px-3.5 py-2 text-xs font-medium text-[#555555] bg-[#f5f5f7] hover:bg-[#e5e5ea] rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-[#1d1d1f] text-white text-xs font-semibold rounded-xl hover:bg-black transition-colors flex items-center gap-1.5"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Terapkan Filter</span>
          </button>
        </div>
      </form>

      {/* Tabel Data Rekap Absensi (PB-35 & PB-37) */}
      <div className="apple-card bg-white border border-[#e5e5ea] rounded-3xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center text-xs text-[#7a7a7a] space-y-2">
            <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p>Memuat rekapitulasi absensi...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-xs text-red-600">
            Gagal mengambil data absensi dari database Supabase.
          </div>
        ) : records.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <UserCheck className="w-8 h-8 text-[#7a7a7a] mx-auto opacity-40 mb-1" />
            <p className="text-sm font-semibold text-[#1d1d1f]">Belum ada catatan absensi</p>
            <p className="text-xs text-[#7a7a7a]">
              Coba ubah atau reset filter jika data yang dicari tidak muncul.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#f5f5f7] border-b border-[#e5e5ea] text-[#7a7a7a] font-semibold">
                  <th className="py-3.5 px-6">Anggota</th>
                  <th className="py-3.5 px-4">Agenda Kegiatan</th>
                  <th className="py-3.5 px-4">Waktu Presensi</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Koreksi Status (PB-37)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {records.map((item) => {
                  const isRowUpdating = isUpdating && updatingId === item.id_absensi;
                  const badgeStyle =
                    STATUS_BADGE_STYLES[item.status_kehadiran] ||
                    "bg-gray-100 text-gray-700 border-gray-200";

                  return (
                    <tr
                      key={item.id_absensi}
                      className="hover:bg-[#f5f5f7]/60 transition-colors"
                    >
                      {/* Kolom Anggota */}
                      <td className="py-4 px-6">
                        <p className="font-semibold text-[#1d1d1f]">
                          {item.anggota?.nama || "Anggota"}
                        </p>
                        <p className="text-[11px] font-mono text-[#7a7a7a]">
                          {item.anggota?.npm || "-"}
                        </p>
                      </td>

                      {/* Kolom Agenda */}
                      <td className="py-4 px-4">
                        <p className="font-medium text-[#1d1d1f]">
                          {item.agenda?.nama_kegiatan || "Agenda Dihapus"}
                        </p>
                      </td>

                      {/* Kolom Waktu */}
                      <td className="py-4 px-4 text-[#555555]">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#7a7a7a] shrink-0" />
                          <span>
                            {item.waktu_absensi
                              ? new Date(item.waktu_absensi).toLocaleString("id-ID", {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                                })
                              : "-"}
                          </span>
                        </div>
                      </td>

                      {/* Kolom Status Saat Ini */}
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badgeStyle}`}
                        >
                          {item.status_kehadiran}
                        </span>
                      </td>

                      {/* Kolom Koreksi Status (PB-37) */}
                      <td className="py-4 px-6 text-right">
                        <div className="inline-flex items-center gap-2">
                          {isRowUpdating && (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0C98F4]" />
                          )}
                          <select
                            aria-label={`Koreksi status ${item.anggota?.nama || "anggota"}`}
                            value={item.status_kehadiran}
                            disabled={isRowUpdating}
                            onChange={(e) =>
                              handleStatusChange(
                                item.id_absensi,
                                item.anggota?.nama || "Anggota",
                                item.status_kehadiran,
                                e.target.value
                              )
                            }
                            className="apple-input px-2.5 py-1.5 text-xs rounded-lg bg-white border border-[#e5e5ea] text-[#1d1d1f] font-medium disabled:opacity-50"
                          >
                            {ALLOWED_STATUSES.map((statusOption) => (
                              <option key={statusOption} value={statusOption}>
                                {statusOption}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Kontrol Pagination */}
        <div className="p-4 px-6 bg-[#f5f5f7] border-t border-[#e5e5ea] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7a7a7a]">
          <span>
            Halaman <strong>{currentPage || 1}</strong> dari <strong>{pageCount || 1}</strong>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={(currentPage || 1) <= 1 || isLoading}
              className="px-3 py-1.5 rounded-lg bg-white border border-[#e5e5ea] text-[#1d1d1f] font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pageCount))}
              disabled={(currentPage || 1) >= pageCount || isLoading}
              className="px-3 py-1.5 rounded-lg bg-white border border-[#e5e5ea] text-[#1d1d1f] font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <span>Selanjutnya</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
