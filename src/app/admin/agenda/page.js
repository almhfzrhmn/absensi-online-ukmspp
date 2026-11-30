"use client";

import { useTable, useDelete } from "@refinedev/core";
import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";

export default function AdminAgendaListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  // 1. Hook useTable Refine untuk tabel agenda (Refine v5 syntax)
  const {
    result: { data: rawAgendas = [], total: totalRecords = 0 } = {},
    tableQuery: { isLoading, isError, refetch } = {},
    currentPage,
    setCurrentPage,
    pageCount,
    setFilters,
  } = useTable({
    resource: "agenda",
    pagination: { pageSize: 10 },
    sorters: {
      initial: [{ field: "jadwal_mulai", order: "desc" }],
    },
  });

  // 2. Hook useDelete Refine untuk aksi hapus (PB-24)
  const { mutate: deleteAgenda, isPending: isDeleting } = useDelete();

  // Handler Cari
  const handleSearch = (e) => {
    e.preventDefault();
    setFilters([
      { field: "nama_kegiatan", operator: "contains", value: searchTerm },
    ]);
  };

  // Handler Konfirmasi Hapus (PB-24)
  const handleDelete = (idAgenda, namaKegiatan) => {
    const isConfirmed = window.confirm(
      `Yakin ingin menghapus agenda "${namaKegiatan}"?\n\nPerhatian: Menghapus agenda dapat memengaruhi catatan presensi yang sudah masuk.`
    );

    if (isConfirmed) {
      deleteAgenda(
        {
          resource: "agenda",
          id: idAgenda,
        },
        {
          onSuccess: () => {
            alert("Agenda berhasil dihapus.");
            refetch();
          },
          onError: (err) => {
            alert(`Gagal menghapus agenda: ${err.message}`);
          },
        }
      );
    }
  };

  const now = new Date();

  // Hitung status kegiatan secara dinamis (PB-22)
  const agendasWithStatus = rawAgendas.map((item) => {
    const start = new Date(item.jadwal_mulai);
    const end = new Date(item.jadwal_selesai);

    let status = "Mendatang";
    if (now >= start && now <= end) {
      status = "Berlangsung";
    } else if (now > end) {
      status = "Selesai";
    }

    return { ...item, statusKegiatan: status };
  });

  // Filter tampilan berdasarkan dropdown status
  const filteredAgendas = filterStatus
    ? agendasWithStatus.filter((item) => item.statusKegiatan === filterStatus)
    : agendasWithStatus;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" />
            <span>Jadwal & Lokasi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
            Kelola Agenda Kegiatan
          </h1>
          <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
            Total agenda: <strong>{totalRecords} kegiatan</strong> terdaftar.
          </p>
        </div>

        {/* Tombol Buat Agenda Baru (Pintasan ke PB-21) */}
        <Link
          href="/admin/agenda/create"
          className="btn-primary py-2.5 px-4 text-xs font-semibold flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Agenda Baru</span>
        </Link>
      </div>

      {/* Bar Pencarian & Filter Status */}
      <div className="apple-card p-4 bg-white border border-[#e5e5ea] rounded-2xl flex flex-col sm:flex-row gap-3">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari nama kegiatan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="apple-input w-full px-4 py-2.5 pl-10 text-xs rounded-xl min-h-[40px]"
            />
            <Search className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 bg-[#1d1d1f] text-white text-xs font-semibold rounded-xl hover:bg-black transition-colors shrink-0"
          >
            Cari
          </button>
        </form>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="apple-input px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
        >
          <option value="">Semua Status Kegiatan</option>
          <option value="Berlangsung">Sedang Berlangsung</option>
          <option value="Mendatang">Mendatang</option>
          <option value="Selesai">Sudah Selesai</option>
        </select>
      </div>

      {/* Tabel Data Agenda */}
      <div className="apple-card bg-white border border-[#e5e5ea] rounded-3xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center text-xs text-[#7a7a7a] space-y-2">
            <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p>Memuat daftar agenda kegiatan...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-xs text-red-600">
            Gagal mengambil data agenda dari database Supabase.
          </div>
        ) : filteredAgendas.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Calendar className="w-8 h-8 text-[#7a7a7a] mx-auto opacity-40 mb-1" />
            <h4 className="text-sm font-semibold text-[#1d1d1f]">Belum Ada Agenda</h4>
            <p className="text-xs text-[#7a7a7a]">Silakan klik tombol "Buat Agenda Baru" untuk menambahkan kegiatan.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#f5f5f7] border-b border-[#e5e5ea] text-[#7a7a7a] font-medium">
                  <th className="py-3.5 px-6">Nama Kegiatan</th>
                  <th className="py-3.5 px-6">Jadwal Pelaksanaan</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6">Pusat Lokasi & Radius</th>
                  <th className="py-3.5 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {filteredAgendas.map((item) => (
                  <tr key={item.id_agenda} className="hover:bg-[#f5f5f7]/40 transition-colors">
                    {/* Nama Kegiatan */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-sm text-[#1d1d1f]">
                        {item.nama_kegiatan}
                      </div>
                      <div className="font-mono text-[10px] text-[#7a7a7a] mt-0.5">
                        ID: {item.id_agenda?.substring(0, 8)}...
                      </div>
                    </td>

                    {/* Jadwal Pelaksanaan */}
                    <td className="py-4 px-6 text-[#555555]">
                      <div className="flex items-center gap-1.5 font-medium text-[#1d1d1f]">
                        <Clock className="w-3.5 h-3.5 text-[#0C98F4] shrink-0" />
                        <span>
                          {new Date(item.jadwal_mulai).toLocaleDateString("id-ID", {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#7a7a7a] mt-0.5 pl-5">
                        {new Date(item.jadwal_mulai).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} -{" "}
                        {new Date(item.jadwal_selesai).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} WIB
                      </div>
                    </td>

                    {/* Status Kegiatan (PB-22) */}
                    <td className="py-4 px-6">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        item.statusKegiatan === "Berlangsung"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : item.statusKegiatan === "Mendatang"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-gray-100 text-gray-700 border border-gray-200"
                      }`}>
                        {item.statusKegiatan}
                      </span>
                    </td>

                    {/* Koordinat & Radius (PB-25) */}
                    <td className="py-4 px-6 text-[#555555]">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        <span className="font-mono text-[11px]">
                          {item.latitude_pusat?.toFixed(4)}, {item.longitude_pusat?.toFixed(4)}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#7a7a7a] pl-5 mt-0.5">
                        Radius: <strong>{item.radius_meter || 200}m</strong>
                      </div>
                    </td>

                    {/* Tombol Aksi: Edit & Hapus (PB-23, PB-24) */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Tombol Edit */}
                        <Link
                          href={`/admin/agenda/edit/${item.id_agenda}`}
                          className="p-2 rounded-lg bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] transition-colors"
                          title="Edit Agenda"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>

                        {/* Tombol Hapus */}
                        <button
                          onClick={() => handleDelete(item.id_agenda, item.nama_kegiatan)}
                          disabled={isDeleting}
                          className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors disabled:opacity-40"
                          title="Hapus Agenda"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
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