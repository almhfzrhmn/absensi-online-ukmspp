"use client";

import { useCreate } from "@refinedev/core";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function CreateAgendaPage() {
  const router = useRouter();
  const { mutate: createAgenda, isPending: isLoading } = useCreate();

  // State Form dengan Nilai Default (PB-25: Radius 200m)
  const [formData, setFormData] = useState({
    nama_kegiatan: "",
    jadwal_mulai: "",
    jadwal_selesai: "",
    latitude_pusat: 5.5483, // Default: Gelanggang Mahasiswa USK
    longitude_pusat: 95.3238,
    radius_meter: 200, // PB-25: Default 200 meter
  });

  const [errorMsg, setErrorMsg] = useState(null);

  // Preset Lokasi Cepat
  const handleSetGelanggangUSK = () => {
    setFormData((prev) => ({
      ...prev,
      latitude_pusat: 5.5483,
      longitude_pusat: 95.3238,
      radius_meter: 200,
    }));
  };

  // Submit Handler dengan Validasi
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    // 1. Validasi Input Dasar
    if (!formData.nama_kegiatan.trim()) {
      setErrorMsg("Nama kegiatan wajib diisi.");
      return;
    }

    if (!formData.jadwal_mulai || !formData.jadwal_selesai) {
      setErrorMsg("Jadwal mulai dan jadwal selesai wajib diisi.");
      return;
    }

    // 2. Validasi Waktu: Selesai harus > Mulai
    const startTime = new Date(formData.jadwal_mulai);
    const endTime = new Date(formData.jadwal_selesai);

    if (endTime <= startTime) {
      setErrorMsg("Jadwal selesai harus lebih lambat dari jadwal mulai.");
      return;
    }

    // 3. Validasi Radius
    const radius = Number(formData.radius_meter);
    if (isNaN(radius) || radius < 10) {
      setErrorMsg("Radius minimal adalah 10 meter.");
      return;
    }

    // 4. Eksekusi Penyimpanan via Refine useCreate
    createAgenda(
      {
        resource: "agenda",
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
          alert("Agenda kegiatan berhasil dibuat!");
          router.push("/admin/agenda");
        },
        onError: (err) => {
          setErrorMsg(err.message || "Gagal menyimpan agenda kegiatan.");
        },
      }
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in-50 duration-200">
      {/* Tombol Kembali & Header */}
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
          <span>Formulir Kegiatan</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
          Buat Agenda Baru
        </h1>
        <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
          Tentukan nama latihan/kegiatan, jadwal waktu absensi, dan titik pusat geolokasi.
        </p>
      </div>

      {/* Alert Error jika validasi gagal */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block">Perhatian:</span>
            <span>{errorMsg}</span>
          </div>
        </div>
      )}

      {/* Formulir Card Apple-Minimalist */}
      <form
        onSubmit={handleSubmit}
        className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm space-y-6"
      >
        {/* Field 1: Nama Kegiatan */}
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
            Nama Kegiatan / Latihan <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Latihan Rutin Tari Ratoh Jaroe"
            value={formData.nama_kegiatan}
            onChange={(e) =>
              setFormData({ ...formData, nama_kegiatan: e.target.value })
            }
            className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
          />
        </div>

        {/* Field 2 & 3: Jadwal Mulai & Selesai */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5"
            >
              <Clock className="w-3.5 h-3.5 text-[#0C98F4]" />
              <span>
                Jadwal Buka Presensi (Mulai) <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              type="datetime-local"
              required
              value={formData.jadwal_mulai}
              onChange={(e) =>
                setFormData({ ...formData, jadwal_mulai: e.target.value })
              }
              className="apple-input w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5"
            >
              <Clock className="w-3.5 h-3.5 text-red-500" />
              <span>
                Jadwal Tutup Presensi (Selesai) <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              type="datetime-local"
              required
              value={formData.jadwal_selesai}
              onChange={(e) =>
                setFormData({ ...formData, jadwal_selesai: e.target.value })
              }
              className="apple-input w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl"
            />
          </div>
        </div>

        {/* Section: Titik Koordinat & Radius (Geofence) */}
        <div className="p-5 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold text-[#1d1d1f] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#0C98F4]" />
                <span>Titik Pusat Presensi & Radius</span>
              </h4>
              <p className="text-[11px] text-[#7a7a7a] mt-0.5">
                Koordinat di mana mahasiswa diwajibkan berada saat tombol presensi ditekan.
              </p>
            </div>

            {/* Tombol Cepat Preset Gelanggang */}
            <button
              type="button"
              onClick={handleSetGelanggangUSK}
              className="px-3 py-1.5 rounded-lg bg-white border border-[#e5e5ea] hover:bg-gray-50 text-[11px] font-semibold text-[#0C98F4] flex items-center gap-1 shrink-0 transition-colors shadow-sm"
            >
              <Sparkles className="w-3 h-3" />
              <span>Isi Gelanggang USK</span>
            </button>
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
                onChange={(e) =>
                  setFormData({ ...formData, latitude_pusat: e.target.value })
                }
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
                onChange={(e) =>
                  setFormData({ ...formData, longitude_pusat: e.target.value })
                }
                className="apple-input w-full px-3 py-2 text-xs rounded-xl font-mono bg-white"
              />
            </div>

            {/* PB-25: Radius Default 200m */}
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
                onChange={(e) =>
                  setFormData({ ...formData, radius_meter: e.target.value })
                }
                className="apple-input w-full px-3 py-2 text-xs rounded-xl font-mono bg-white font-bold text-[#0C98F4]"
              />
            </div>
          </div>
        </div>

        {/* Tombol Simpan */}
        <div className="flex justify-end gap-3 pt-2">
          <Link
            href="/admin/agenda"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#555555] hover:bg-[#f5f5f7] border border-[#e5e5ea] transition-colors"
          >
            Batal
          </Link>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary px-6 py-2.5 text-xs font-semibold flex items-center gap-2 min-h-[40px] disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <span>Simpan Agenda Kegiatan</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}