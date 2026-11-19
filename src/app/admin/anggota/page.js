"use client";

import { useTable } from "@refinedev/core";
import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  UserX,
  GraduationCap,
  Sparkles,
  Phone,
  Mail,
} from "lucide-react";

export default function AnggotaListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedJenis, setSelectedJenis] = useState("");

  // Hook Refine: otomatis mengurus pagination, sorting, dan filter data
  const {
    result: { data: members, total: totalRecords },
    tableQuery: { isLoading, isError },
    currentPage,
    setCurrentPage,
    pageCount,
    setFilters,
  } = useTable({
    resource: "anggota",
    pagination: { pageSize: 10 },
    sorters: {
      initial: [{ field: "nama", order: "asc" }],
    },
  });

  // Handler Pencarian
  const handleSearch = (e) => {
    e.preventDefault();
    setFilters([
      { field: "nama", operator: "contains", value: searchTerm },
      ...(selectedStatus ? [{ field: "status_keanggotaan", operator: "eq", value: selectedStatus }] : []),
      ...(selectedJenis ? [{ field: "jenis_anggota", operator: "eq", value: selectedJenis }] : []),
    ]);
  };

  // Handler Filter Dropdown
  const handleFilterChange = (status, jenis) => {
    setSelectedStatus(status);
    setSelectedJenis(jenis);
    setFilters([
      ...(searchTerm ? [{ field: "nama", operator: "contains", value: searchTerm }] : []),
      ...(status ? [{ field: "status_keanggotaan", operator: "eq", value: status }] : []),
      ...(jenis ? [{ field: "jenis_anggota", operator: "eq", value: jenis }] : []),
    ]);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
            <Users className="w-4 h-4" />
            <span>Data Master Organisasi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
            Daftar Anggota UKM SPP
          </h1>
          <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
            Total terdaftar: <strong>{totalRecords ?? 0} anggota</strong> pada Buku Induk.
          </p>
        </div>

        {/* Tombol Tambah Anggota (Pintasan PB-15) */}
        <div>
          <Link
            href="/admin/anggota/create"
            className="btn-primary py-2.5 px-4 text-xs font-semibold flex items-center gap-2"
          >
            <span>+ Tambah Anggota Baru</span>
          </Link>
        </div>
      </div>

      {/* Bar Pencarian & Filter */}
      <div className="apple-card p-4 bg-white border border-[#e5e5ea] rounded-2xl flex flex-col md:flex-row gap-3">
        {/* Form Search */}
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari berdasarkan nama anggota..."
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

        {/* Dropdown Filters */}
        <div className="flex flex-wrap gap-2">
          {/* Filter Status */}
          <select
            value={selectedStatus}
            onChange={(e) => handleFilterChange(e.target.value, selectedJenis)}
            className="apple-input px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
          >
            <option value="">Semua Status</option>
            <option value="Aktif">Status: Aktif</option>
            <option value="Tidak Aktif">Status: Tidak Aktif</option>
            <option value="Alumni">Status: Alumni</option>
          </select>

          {/* Filter Jenis */}
          <select
            value={selectedJenis}
            onChange={(e) => handleFilterChange(selectedStatus, e.target.value)}
            className="apple-input px-3 py-2 text-xs rounded-xl min-h-[40px] bg-white text-[#1d1d1f]"
          >
            <option value="">Semua Jenis</option>
            <option value="Tetap">Anggota Tetap</option>
            <option value="Muda">Anggota Muda</option>
          </select>
        </div>
      </div>

      {/* Tabel Data Anggota */}
      <div className="apple-card bg-white border border-[#e5e5ea] rounded-3xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center text-xs text-[#7a7a7a] space-y-2">
            <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p>Memuat data anggota...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-xs text-red-600">
            Gagal mengambil data dari database Supabase.
          </div>
        ) : members.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Users className="w-8 h-8 text-[#7a7a7a] mx-auto opacity-40 mb-1" />
            <h4 className="text-sm font-semibold text-[#1d1d1f]">Tidak Ada Data Ditemukan</h4>
            <p className="text-xs text-[#7a7a7a]">Coba ubah kata kunci pencarian atau reset filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#f5f5f7] border-b border-[#e5e5ea] text-[#7a7a7a] font-medium">
                  <th className="py-3.5 px-6">NPM & Nomor ID</th>
                  <th className="py-3.5 px-6">Nama & Kontak</th>
                  <th className="py-3.5 px-6">Fakultas / Jurusan</th>
                  <th className="py-3.5 px-6">Jenis Anggota</th>
                  <th className="py-3.5 px-6">Status Keanggotaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {members.map((member) => (
                  <tr key={member.id_internal} className="hover:bg-[#f5f5f7]/40 transition-colors">
                    {/* NPM & Nomor Anggota */}
                    <td className="py-4 px-6">
                      <div className="font-mono font-bold text-sm text-[#1d1d1f]">
                        {member.npm}
                      </div>
                      <div className="font-mono text-[11px] text-[#0C98F4] mt-0.5">
                        {member.jenis_anggota === "Tetap"
                          ? `No. Anggota: ${member.nomor_anggota || "-"}`
                          : `No. Unik: ${member.nomor_unik || "-"}`}
                      </div>
                    </td>

                    {/* Nama & Kontak */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-sm text-[#1d1d1f]">
                        {member.nama}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-[#7a7a7a] mt-1">
                        {member.no_hp && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {member.no_hp}
                          </span>
                        )}
                        {member.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {member.email}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Fakultas / Jurusan */}
                    <td className="py-4 px-6 text-[#555555]">
                      <div className="font-medium">{member.fakultas || "-"}</div>
                      <div className="text-[11px] text-[#7a7a7a]">{member.jurusan || "-"}</div>
                    </td>

                    {/* Jenis Anggota */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                        member.jenis_anggota === "Tetap"
                          ? "bg-blue-50 text-[#0C98F4] border border-[#0C98F4]/20"
                          : "bg-purple-50 text-purple-700 border border-purple-200"
                      }`}>
                        {member.jenis_anggota === "Tetap" ? (
                          <Sparkles className="w-3 h-3" />
                        ) : (
                          <GraduationCap className="w-3 h-3" />
                        )}
                        <span>Anggota {member.jenis_anggota}</span>
                      </span>
                    </td>

                    {/* Status Keanggotaan */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                        member.status_keanggotaan === "Aktif"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : member.status_keanggotaan === "Tidak Aktif"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-gray-100 text-gray-700 border border-gray-200"
                      }`}>
                        {member.status_keanggotaan === "Aktif" ? (
                          <UserCheck className="w-3 h-3" />
                        ) : (
                          <UserX className="w-3 h-3" />
                        )}
                        <span>{member.status_keanggotaan}</span>
                      </span>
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
            Halaman <strong>{currentPage}</strong> dari <strong>{pageCount || 1}</strong>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage <= 1 || isLoading}
              className="px-3 py-1.5 rounded-lg bg-white border border-[#e5e5ea] text-[#1d1d1f] font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pageCount))}
              disabled={currentPage >= pageCount || isLoading}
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