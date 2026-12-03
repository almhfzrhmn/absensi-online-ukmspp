"use client";

import { useTable, useDelete } from "@refinedev/core";
import { useState } from "react";
import Link from "next/link";
import {
  Megaphone,
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function AdminPengumumanListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [feedback, setFeedback] = useState(null);

  const {
    result: { data: announcements = [], total: totalRecords = 0 } = {},
    tableQuery: { isLoading, isError, refetch } = {},
    currentPage,
    setCurrentPage,
    pageCount,
    setFilters,
  } = useTable({
    resource: "pengumuman",
    pagination: { pageSize: 10 },
    sorters: {
      initial: [{ field: "created_at", order: "desc" }],
    },
  });

  const { mutate: deletePengumuman, isPending: isDeleting } = useDelete();

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(
      searchTerm.trim()
        ? [{ field: "judul", operator: "contains", value: searchTerm.trim() }]
        : [],
      "replace"
    );
    setCurrentPage(1);
  };

  const handleDelete = (idPengumuman, judul) => {
    const isConfirmed = window.confirm(
      `Yakin ingin menghapus pengumuman "${judul}"?`
    );
    if (!isConfirmed) return;

    setFeedback(null);
    deletePengumuman(
      {
        resource: "pengumuman",
        id: idPengumuman,
      },
      {
        onSuccess: () => {
          setFeedback({
            type: "success",
            message: `Pengumuman "${judul}" berhasil dihapus.`,
          });
          refetch();
        },
        onError: (err) => {
          setFeedback({
            type: "error",
            message: `Gagal menghapus pengumuman: ${err?.message || "Terjadi kesalahan"}`,
          });
        },
      }
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
            <Megaphone className="w-4 h-4" />
            <span>Komunikasi Organisasi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
            Kelola Pengumuman
          </h1>
          <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
            Total pengumuman: <strong>{totalRecords} pengumuman</strong> terbit.
          </p>
        </div>

        <Link
          href="/admin/pengumuman/create"
          className="btn-primary py-2.5 px-4 text-xs font-semibold flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengumuman</span>
        </Link>
      </div>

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

      <div className="apple-card p-4 bg-white border border-[#e5e5ea] rounded-2xl">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari judul pengumuman..."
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
      </div>

      <div className="apple-card bg-white border border-[#e5e5ea] rounded-3xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center text-xs text-[#7a7a7a] space-y-2">
            <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p>Memuat daftar pengumuman...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-xs text-red-600">
            Gagal mengambil data pengumuman dari database Supabase.
          </div>
        ) : announcements.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Megaphone className="w-8 h-8 text-[#7a7a7a] mx-auto opacity-40 mb-1" />
            <p className="text-sm font-semibold text-[#1d1d1f]">Belum ada pengumuman</p>
            <p className="text-xs text-[#7a7a7a]">
              Klik tombol Buat Pengumuman untuk menyampaikan informasi terbaru ke seluruh anggota.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#f5f5f7] border-b border-[#e5e5ea] text-[#7a7a7a] font-semibold">
                  <th className="py-3.5 px-6">Judul & Ringkasan</th>
                  <th className="py-3.5 px-4">Tanggal Terbit</th>
                  <th className="py-3.5 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {announcements.map((item) => (
                  <tr
                    key={item.id_pengumuman}
                    className="hover:bg-[#f5f5f7]/60 transition-colors"
                  >
                    <td className="py-4 px-6 max-w-md">
                      <p className="font-semibold text-sm text-[#1d1d1f]">
                        {item.judul}
                      </p>
                      <p className="text-xs text-[#7a7a7a] mt-1 line-clamp-2">
                        {item.isi_pengumuman}
                      </p>
                    </td>

                    <td className="py-4 px-4 text-[#555555] whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#7a7a7a] shrink-0" />
                        <span>
                          {item.created_at
                            ? new Date(item.created_at).toLocaleString("id-ID", {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })
                            : "-"}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/admin/pengumuman/edit/${item.id_pengumuman}`}
                          className="p-2 rounded-lg bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] transition-colors"
                          title="Edit Pengumuman"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id_pengumuman, item.judul)}
                          disabled={isDeleting}
                          className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors disabled:opacity-40"
                          title="Hapus Pengumuman"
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
