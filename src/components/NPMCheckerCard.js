"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, CheckCircle2, AlertCircle, ArrowRight, User, ShieldCheck } from "lucide-react";

export default function NPMCheckerCard() {
  const [npmInput, setNpmInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const sampleNPMs = [
    { label: "Muda (Siap Aktivasi)", npm: "2308107010045" },
    { label: "Tetap (Sudah Aktif)", npm: "2208107010012" },
    { label: "Admin Sekum", npm: "2208107010001" },
  ];

  const handleCheck = async (e) => {
    if (e) e.preventDefault();
    if (!npmInput.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/auth/validate-npm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ npm: npmInput }),
      });
      const data = await res.json();

      if (data.success) {
        setResult(data.data);
      } else {
        setError(data);
      }
    } catch (err) {
      setError({ message: "Gagal terhubung ke server. Silakan coba lagi." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-2xl sm:rounded-3xl max-w-xl mx-auto">
      <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider mb-2">
        <ShieldCheck className="w-4 h-4" />
        <span>Pengecekan Kelayakan Akun</span>
      </div>

      <h3 className="text-xl sm:text-2xl font-semibold text-[#1d1d1f] tracking-tight">
        Periksa NPM Anda pada Data Master
      </h3>
      <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1 mb-5">
        Hanya anggota terdaftar yang berhak mengaktifkan akun absensi. Cek status NPM Anda langsung:
      </p>

      {/* Form Input */}
      <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-2.5 mb-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Masukkan 13 digit NPM USK..."
            value={npmInput}
            onChange={(e) => setNpmInput(e.target.value)}
            className="apple-input w-full px-4 py-3 pl-10 text-sm rounded-full min-h-[44px]"
            maxLength={13}
          />
          <Search className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
        <button
          type="submit"
          disabled={loading || !npmInput.trim()}
          className="btn-primary px-6 py-3 text-sm font-semibold min-h-[44px] shrink-0 disabled:opacity-50"
        >
          {loading ? "Memeriksa..." : "Cek Kelayakan"}
        </button>
      </form>

      {/* Quick Test Chips */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#7a7a7a] mb-5">
        <span>Coba NPM contoh:</span>
        {sampleNPMs.map((item) => (
          <button
            key={item.npm}
            type="button"
            onClick={() => {
              setNpmInput(item.npm);
              setTimeout(() => {
                // Auto check
              }, 50);
            }}
            className="px-2.5 py-1 rounded-full bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] font-mono transition-colors"
          >
            {item.npm} ({item.label})
          </button>
        ))}
      </div>

      {/* Result Found (Eligible for Activation) */}
      {result && (
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-[#0C98F4]/30 space-y-3 animate-in fade-in-50 duration-200">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-[#0C98F4] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#0C98F4] shrink-0" />
              <span>NPM Terdaftar & Siap Aktivasi!</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#0C98F4] text-white text-[10px] font-semibold">
              Anggota {result.jenis_anggota}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-[#0C98F4]/20">
            <div>
              <span className="text-[#7a7a7a] block text-[10px]">Nama Lengkap</span>
              <span className="font-semibold text-[#1d1d1f]">{result.nama}</span>
            </div>
            <div>
              <span className="text-[#7a7a7a] block text-[10px]">Fakultas / Jurusan</span>
              <span className="font-semibold text-[#1d1d1f] truncate block">
                {result.fakultas} / {result.jurusan}
              </span>
            </div>
            <div>
              <span className="text-[#7a7a7a] block text-[10px]">
                {result.jenis_anggota === "Tetap" ? "Nomor Anggota" : "Nomor Unik (Auto)"}
              </span>
              <span className="font-mono font-semibold text-[#0C98F4]">
                {result.nomor_anggota || result.nomor_unik}
              </span>
            </div>
            <div>
              <span className="text-[#7a7a7a] block text-[10px]">Bidang Kesenian</span>
              <span className="font-semibold text-[#1d1d1f]">{result.bidang_diambil || "-"}</span>
            </div>
          </div>

          <Link
            href={`/auth/register?npm=${result.npm}`}
            className="w-full btn-primary py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm min-h-[40px]"
          >
            <span>Lanjutkan Aktivasi Akun Sekarang</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Error or Already Active */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-2 animate-in fade-in-50 duration-200">
          <div className="flex items-center gap-2 text-amber-900 font-semibold">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{error.error_code === "ACCOUNT_ALREADY_EXISTS" ? "Akun Sudah Aktif" : "Perhatian"}</span>
          </div>
          <p className="text-amber-800 leading-relaxed">{error.message}</p>
          {error.error_code === "ACCOUNT_ALREADY_EXISTS" && (
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1 font-semibold text-[#0C98F4] hover:underline pt-1"
            >
              <span>Masuk ke Halaman Login</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
