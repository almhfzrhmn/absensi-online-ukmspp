"use client";

import { useOne, useUpdate } from "@refinedev/core";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";

// Helper agar ISO datetime Supabase cocok dengan input datetime-local
function formatDatetimeLocal(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function EditAgendaPage() {
  const router = useRouter();
  const params = useParams();
  const agendaId = params?.id;

  // 1. Ambil data lama agenda dari Supabase via useOne
  const { data: agendaData, isLoading: loadingAgenda } = useOne({
    resource: "agenda",
    id: agendaId,
  });

  // 2. Hook untuk update agenda
  const { mutate: updateAgenda, isPending: isUpdating } = useUpdate();

  const [formData, setFormData] = useState({
    nama_kegiatan: "",
    jadwal_mulai: "",
    jadwal_selesai: "",
    latitude_pusat: 5.5483,
    longitude_pusat: 95.3238,
    radius_meter: 200,
  });

  const [errorMsg, setErrorMsg] = useState(null);

  // Isi form dengan data lama setelah useOne selesai mengambil data
  useEffect(() => {
    if (agendaData?.data) {
      const item = agendaData.data;
      setFormData({
        nama_kegiatan: item.nama_kegiatan || "",
        jadwal_mulai: formatDatetimeLocal(item.jadwal_mulai),
        jadwal_selesai: formatDatetimeLocal(item.jadwal_selesai),
        latitude_pusat: item.latitude_pusat || 5.5483,
        longitude_pusat: item.longitude_pusat || 95.3238,
        radius_meter: item.radius_meter || 200,
      });
    }
  }, [agendaData]);

  // Submit Handler Update
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    const startTime = new Date(formData.jadwal_mulai);
    const endTime = new Date(formData.jadwal_selesai);

    if (endTime <= startTime) {
      setErrorMsg("Jadwal selesai harus lebih lambat dari jadwal mulai.");
      return;
    }

    const radius = Number(formData.radius_meter);
    if (isNaN(radius) || radius < 10) {
      setErrorMsg("Radius minimal adalah 10 meter.");
      return;
    }

    updateAgenda(
      {
        resource: "agenda",
        id: agendaId,
        values: {
          nama_kegiatan: formData.nama_kegiatan.trim(),
          jadwal_mulai: startTime.toISOString(),
          jadwal_selesai: endTime.toISOString(),
          latitude_pusat: Number(formData.latitude_pusat),
          longitude_pusat: Number(formData.longitude_pusat),
          radius_meter: radius,
        },
      },
      {
        onSuccess: () => {
          alert("Agenda kegiatan berhasil diperbarui!");
          router.push("/admin/agenda");
        },
        onError: (err) => {
          setErrorMsg(err.message || "Gagal memperbarui agenda.");
        },
      }
    );
  };

  if (loadingAgenda) {
    return (
      <div className="p-12 text-center text-xs text-[#7a7a7a] space-y-2">
        <Loader2 className="w-6 h-6 animate-spin text-[#0C98F4] mx-auto" />
        <p>Memuat data agenda...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in-50 duration-200">
      <div>
        <Link
          href="/admin/agenda"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#7a7a7a] hover:text-[#1d1d1f] mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Daftar Agenda</span>
        </Link>

        <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
          <Calendar className="w-4 h-4" />
          <span>Edit Kegiatan</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
          Perbarui Agenda Kegiatan
        </h1>
        <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
          Sesuaikan waktu pelaksanaan atau koordinat lokasi latihan jika ada perubahan.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block">Perhatian:</span>
            <span>{errorMsg}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
            Nama Kegiatan / Latihan <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.nama_kegiatan}
            onChange={(e) => setFormData({ ...formData, nama_kegiatan: e.target.value })}
            className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0C98F4]" />
              <span>Jadwal Buka Presensi (Mulai) <span className="text-red-500">*</span></span>
            </label>
            <input
              type="datetime-local"
              required
              value={formData.jadwal_mulai}
              onChange={(e) => setFormData({ ...formData, jadwal_mulai: e.target.value })}
              className="apple-input w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-red-500" />
              <span>Jadwal Tutup Presensi (Selesai) <span className="text-red-500">*</span></span>
            </label>
            <input
              type="datetime-local"
              required
              value={formData.jadwal_selesai}
              onChange={(e) => setFormData({ ...formData, jadwal_selesai: e.target.value })}
              className="apple-input w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl"
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] space-y-4">
          <div>
            <h4 className="text-xs font-bold text-[#1d1d1f] flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#0C98F4]" />
              <span>Titik Pusat Presensi & Radius</span>
            </h4>
            <p className="text-[11px] text-[#7a7a7a] mt-0.5">
              Ubah koordinat jika lokasi latihan dipindahkan ke tempat lain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-[#7a7a7a] mb-1">
                Latitude Pusat
              </label>
              <input
                type="number"
                step="any"
                required
                value={formData.latitude_pusat}
                onChange={(e) => setFormData({ ...formData, latitude_pusat: e.target.value })}
                className="apple-input w-full px-3 py-2 text-xs rounded-xl font-mono bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#7a7a7a] mb-1">
                Longitude Pusat
              </label>
              <input
                type="number"
                step="any"
                required
                value={formData.longitude_pusat}
                onChange={(e) => setFormData({ ...formData, longitude_pusat: e.target.value })}
                className="apple-input w-full px-3 py-2 text-xs rounded-xl font-mono bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#7a7a7a] mb-1">
                Radius Toleransi (Meter)
              </label>
              <input
                type="number"
                min="10"
                max="5000"
                required
                value={formData.radius_meter}
                onChange={(e) => setFormData({ ...formData, radius_meter: e.target.value })}
                className="apple-input w-full px-3 py-2 text-xs rounded-xl font-mono bg-white font-bold text-[#0C98F4]"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Link
            href="/admin/agenda"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#555555] hover:bg-[#f5f5f7] border border-[#e5e5ea] transition-colors"
          >
            Batal
          </Link>

          <button
            type="submit"
            disabled={isUpdating}
            className="btn-primary px-6 py-2.5 text-xs font-semibold flex items-center gap-2 min-h-[40px] disabled:opacity-50"
          >
            {isUpdating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan Perubahan...</span>
              </>
            ) : (
              <span>Simpan Perubahan</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}