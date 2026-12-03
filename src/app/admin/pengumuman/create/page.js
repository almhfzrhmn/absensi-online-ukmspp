"use client";

import { useCreate } from "@refinedev/core";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Megaphone,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Send,
} from "lucide-react";

export default function CreatePengumumanPage() {
  const router = useRouter();
  const { mutate: createPengumuman, isPending } = useCreate();

  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!judul.trim()) {
      setErrorMsg("Judul pengumuman wajib diisi.");
      return;
    }
    if (!isi.trim()) {
      setErrorMsg("Isi pengumuman tidak boleh kosong.");
      return;
    }

    createPengumuman(
      {
        resource: "pengumuman",
        values: {
          judul_pengumuman: judul.trim(),
          isi_pengumuman: isi.trim(),
        },
      },
      {
        onSuccess: () => {
          router.push("/admin/pengumuman");
        },
        onError: (err) => {
          setErrorMsg(err?.message || "Gagal menerbitkan pengumuman.");
        },
      }
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in-50 duration-200">
      <div className="space-y-2">
        <Link
          href="/admin/pengumuman"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a7a7a] hover:text-[#1d1d1f] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Daftar Pengumuman</span>
        </Link>

        <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider">
          <Megaphone className="w-4 h-4" />
          <span>Pengumuman Baru</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
          Buat Pengumuman
        </h1>
        <p className="text-xs sm:text-sm text-[#7a7a7a]">
          Pengumuman yang diterbitkan akan langsung terlihat oleh seluruh anggota UKM SPP.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl space-y-5 shadow-sm"
      >
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#1d1d1f]">
            Judul Pengumuman <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Contoh: Jadwal Latihan Rutin & Persiapan Pentas"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            maxLength={150}
            className="apple-input w-full px-4 py-2.5 text-sm rounded-xl"
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#1d1d1f]">
            Isi Pengumuman <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={7}
            placeholder="Tuliskan detail pengumuman, lokasi, perlengkapan, atau imbauan untuk anggota..."
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            className="apple-input w-full px-4 py-3 text-sm rounded-2xl resize-y"
            required
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#e5e5ea]">
          <Link
            href="/admin/pengumuman"
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#555555] bg-[#f5f5f7] hover:bg-[#e5e5ea] transition-colors"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="btn-primary py-2.5 px-5 text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{isPending ? "Menerbitkan..." : "Terbitkan Pengumuman"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
