"use client";

import { useCreate } from "@refinedev/core";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  UserPlus,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Sparkles,
  GraduationCap,
  UserCheck,
  HelpCircle,
} from "lucide-react";

export default function CreateAnggotaPage() {
  const router = useRouter();
  const { mutate: createAnggota, isPending: isLoading } = useCreate();

  const [formData, setFormData] = useState({
    npm: "",
    nama: "",
    jenis_anggota: "Tetap",
    status_keanggotaan: "Aktif",
    fakultas: "",
    jurusan: "",
    no_hp: "",
    email: "",
    nomor_anggota: "",
    nomor_unik: "",
  });

  const [errorMsg, setErrorMsg] = useState(null);
  const [isCheckingNpm, setIsCheckingNpm] = useState(false);
  const [npmStatus, setNpmStatus] = useState(null); // null, "checking", "available", "taken"

  // Generate nomor_unik otomatis untuk Anggota Muda: 4 digit depan + 2 digit belakang NPM
  const generateNomorUnik = (npm) => {
    if (!npm || npm.length < 6) return "";
    const depan = npm.slice(0, 4);
    const belakang = npm.slice(-2);
    return `${depan}${belakang}`;
  };

  // Cek ketersediaan NPM di database
  const checkNpmAvailability = async (npm) => {
    if (!npm || npm.length < 13) {
      setNpmStatus(null);
      return;
    }
    setIsCheckingNpm(true);
    setNpmStatus("checking");
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/admin/anggota/check-npm?npm=${encodeURIComponent(npm)}`);
      const data = await res.json();
      if (data.exists) {
        setNpmStatus("taken");
        setErrorMsg("NPM sudah terdaftar. Gunakan NPM lain.");
      } else {
        setNpmStatus("available");
      }
    } catch (err) {
      setNpmStatus(null);
      setErrorMsg("Gagal memeriksa NPM. Coba lagi.");
    } finally {
      setIsCheckingNpm(false);
    }
  };

  // Handle perubahan NPM
  const handleNpmChange = (e) => {
    const npm = e.target.value.replace(/\D/g, "").slice(0, 20); // Hanya angka, max 20 digit
    setFormData((prev) => ({ ...prev, npm }));
    setNpmStatus(null);
    setErrorMsg(null);
    // Debounce check
    clearTimeout(window.npmCheckTimer);
    window.npmCheckTimer = setTimeout(() => checkNpmAvailability(npm), 500);
  };

  // Handle perubahan Jenis Anggota
  const handleJenisChange = (jenis) => {
    setFormData((prev) => {
      const next = { ...prev, jenis_anggota: jenis };
      if (jenis === "Muda" && next.npm) {
        next.nomor_unik = generateNomorUnik(next.npm);
        next.nomor_anggota = "";
      } else if (jenis === "Tetap") {
        next.nomor_unik = "";
      }
      return next;
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validasi wajib
    if (!formData.npm.trim()) {
      setErrorMsg("NPM wajib diisi.");
      return;
    }
    if (formData.npm.length < 13) {
      setErrorMsg("NPM minimal 13 digit.");
      return;
    }
    if (!formData.nama.trim()) {
      setErrorMsg("Nama anggota wajib diisi.");
      return;
    }
    if (!formData.fakultas.trim()) {
      setErrorMsg("Fakultas wajib diisi.");
      return;
    }
    if (!formData.jurusan.trim()) {
      setErrorMsg("Jurusan wajib diisi.");
      return;
    }
    if (!formData.no_hp.trim()) {
      setErrorMsg("Nomor HP wajib diisi.");
      return;
    }
    if (!formData.email.trim()) {
      setErrorMsg("Email wajib diisi.");
      return;
    }
    // Validasi format email sederhana
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMsg("Format email tidak valid.");
      return;
    }
    // Validasi nomor_anggota untuk Anggota Tetap
    if (formData.jenis_anggota === "Tetap" && !formData.nomor_anggota.trim()) {
      setErrorMsg("Nomor Anggota wajib diisi untuk Anggota Tetap.");
      return;
    }

    // Siapkan payload
    const payload = {
      npm: formData.npm.trim(),
      nama: formData.nama.trim(),
      jenis_anggota: formData.jenis_anggota,
      status_keanggotaan: formData.status_keanggotaan,
      fakultas: formData.fakultas.trim(),
      jurusan: formData.jurusan.trim(),
      no_hp: formData.no_hp.trim(),
      email: formData.email.trim().toLowerCase(),
    };

    if (formData.jenis_anggota === "Tetap") {
      payload.nomor_anggota = formData.nomor_anggota.trim();
    } else {
      payload.nomor_unik = formData.nomor_unik;
    }

    createAnggota(
      {
        resource: "anggota",
        values: payload,
      },
      {
        onSuccess: () => {
          alert("Anggota baru berhasil ditambahkan!");
          router.push("/admin/anggota");
        },
        onError: (err) => {
          // Tangani error unique constraint dari database
          if (err.message?.includes("duplicate") || err.message?.includes("unique")) {
            setErrorMsg("NPM sudah terdaftar di database.");
          } else {
            setErrorMsg(err.message || "Gagal menyimpan data anggota.");
          }
        },
      }
    );
  };

  // Cleanup timer on unmount
  // Note: cleanup handled by component unmount in Next.js

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in-50 duration-200">
      {/* Tombol Kembali & Header */}
      <div>
        <Link
          href="/admin/anggota"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#7a7a7a] hover:text-[#1d1d1f] mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Daftar Anggota</span>
        </Link>

        <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-1">
          <UserPlus className="w-4 h-4" />
          <span>Formulir Anggota</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
          Tambah Anggota Baru
        </h1>
        <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
          Isi data lengkap anggota. NPM bersifat unik; nomor unik untuk Anggota Muda dibuat otomatis.
        </p>
      </div>

      {/* Alert Error */}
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
      <form onSubmit={handleSubmit} className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm space-y-6">
        {/* Field 1: NPM */}
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5">
            NPM (Nomor Induk Mahasiswa) <span className="text-red-500">*</span>
            {npmStatus === "checking" && (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0C98F4]" />
            )}
            {npmStatus === "available" && (
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
            )}
            {npmStatus === "taken" && (
              <AlertCircle className="w-3.5 h-3.5 text-red-600" />
            )}
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: 2306123456"
            value={formData.npm}
            onChange={handleNpmChange}
            className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl font-mono"
            maxLength={20}
          />
          <p className="text-[11px] text-[#7a7a7a] mt-1.5 flex items-center gap-1">
            {npmStatus === "checking" && <span>Memeriksa ketersediaan NPM...</span>}
            {npmStatus === "available" && <span className="text-emerald-600">NPM tersedia untuk digunakan.</span>}
            {npmStatus === "taken" && <span className="text-red-600">NPM sudah terdaftar, gunakan NPM lain.</span>}
            {!npmStatus && formData.npm && <span>Minimal 6 digit angka. Tekan Tab untuk cek otomatis.</span>}
          </p>
        </div>

        {/* Field 2: Nama */}
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Almahfuzh F Rohman"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
          />
        </div>

        {/* Field 3: Jenis Anggota */}
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
            Jenis Anggota <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleJenisChange("Tetap")}
              className={`p-4 rounded-2xl border-2 text-xs font-semibold text-center transition-all ${
                formData.jenis_anggota === "Tetap"
                  ? "border-[#0C98F4] bg-blue-50 text-[#0C98F4]"
                  : "border-[#e5e5ea] bg-white text-[#555555] hover:border-[#0C98F4]/50"
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Anggota Tetap</span>
              </div>
              <p className="text-[10px] opacity-70">Punya nomor anggota manual</p>
            </button>
            <button
              type="button"
              onClick={() => handleJenisChange("Muda")}
              className={`p-4 rounded-2xl border-2 text-xs font-semibold text-center transition-all ${
                formData.jenis_anggota === "Muda"
                  ? "border-purple-500 bg-purple-50 text-purple-700"
                  : "border-[#e5e5ea] bg-white text-[#555555] hover:border-purple-300/50"
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <GraduationCap className="w-4 h-4" />
                <span>Anggota Muda</span>
              </div>
              <p className="text-[10px] opacity-70">Nomor unik otomatis dari NPM</p>
            </button>
          </div>
        </div>

        {/* Field 4: Status Keanggotaan */}
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
            Status Keanggotaan <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.status_keanggotaan}
            onChange={(e) => setFormData({ ...formData, status_keanggotaan: e.target.value })}
            className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
          >
            <option value="Aktif">Aktif</option>
            <option value="Tidak Aktif">Tidak Aktif</option>
            <option value="Alumni">Alumni</option>
          </select>
          <p className="text-[11px] text-[#7a7a7a] mt-1">
            Hanya anggota <strong className="text-[#1d1d1f]">Aktif</strong> yang dapat melakukan absensi.
          </p>
        </div>

        {/* Field 5 & 6: Fakultas & Jurusan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
              Fakultas <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Fakultas Ilmu Komputer"
              value={formData.fakultas}
              onChange={(e) => setFormData({ ...formData, fakultas: e.target.value })}
              className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
              Jurusan / Program Studi <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Informatika"
              value={formData.jurusan}
              onChange={(e) => setFormData({ ...formData, jurusan: e.target.value })}
              className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
            />
          </div>
        </div>

        {/* Field 7 & 8: No HP & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5">
              Nomor HP / WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              value={formData.no_hp}
              onChange={(e) => setFormData({ ...formData, no_hp: e.target.value })}
              className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5 flex items-center gap-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="Contoh: arridho@student.usk.ac.id"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl"
            />
          </div>
        </div>

        {/* Field Khusus berdasarkan Jenis Anggota */}
        {formData.jenis_anggota === "Tetap" && (
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <Sparkles className="w-4 h-4 text-[#0C98F4]" />
              <span className="font-semibold text-[#0C98F4]">Anggota Tetap - Nomor Anggota Manual</span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
                Nomor Anggota <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: SPP-2024-001"
                value={formData.nomor_anggota}
                onChange={(e) => setFormData({ ...formData, nomor_anggota: e.target.value })}
                className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl font-mono"
              />
              <p className="text-[11px] text-[#7a7a7a] mt-1">Isi nomor anggota sesuai standar organisasi.</p>
            </div>
          </div>
        )}

        {formData.jenis_anggota === "Muda" && (
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <GraduationCap className="w-4 h-4 text-purple-600" />
              <span className="font-semibold text-purple-700">Anggota Muda - Nomor Unik Otomatis</span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
                Nomor Unik (Terisi Otomatis)
              </label>
              <input
                type="text"
                readOnly
                value={formData.nomor_unik || (formData.npm ? generateNomorUnik(formData.npm) : "Isi NPM terlebih dahulu...")}
                className="apple-input w-full px-4 py-3 text-xs sm:text-sm rounded-xl font-mono bg-[#f5f5f7] text-[#7a7a7a]"
              />
              <p className="text-[11px] text-[#7a7a7a] mt-1 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Format: 4 digit depan NPM + 2 digit belakang NPM. Contoh: NPM 2306123456 → Nomor Unik: 230656</span>
              </p>
            </div>
          </div>
        )}

        {/* Tombol Simpan */}
        <div className="flex justify-end gap-3 pt-2">
          <Link
            href="/admin/anggota"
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
              <span>Simpan Anggota Baru</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}