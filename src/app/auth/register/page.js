"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  UserCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Sparkles,
  ShieldAlert,
} from "lucide-react";

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { validateNPM, register } = useAuth();

  const [step, setStep] = useState(1); // 1: Check NPM, 2: Fill Email & Password
  const [npm, setNpm] = useState("");
  const [memberData, setMemberData] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successData, setSuccessData] = useState(null);

  // Auto populate NPM if passed via URL query
  useEffect(() => {
    const queryNpm = searchParams.get("npm");
    if (queryNpm) {
      setNpm(queryNpm);
      handleVerifyNPM(queryNpm);
    }
  }, [searchParams]);

  const handleVerifyNPM = async (targetNpm) => {
    const checkValue = (targetNpm || npm).trim();
    if (!checkValue) {
      setError("Silakan masukkan 13 digit NPM USK Anda.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await validateNPM(checkValue);

      if (res && res.success && res.data) {
        setMemberData(res.data);
        const dbEmail = res.data.email?.trim();
        if (dbEmail && dbEmail.includes("@")) {
          setEmail(dbEmail);
        } else {
          setEmail("Email kamu belum ada di database");
        }
        setStep(2);
      } else {
        setError(res?.message || "NPM tidak terdaftar dalam database anggota.");
        setMemberData(null);
      }
    } catch (err) {
      setError("Gagal menghubungkan ke server validasi data master.");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteActivation = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }

    if (password.length < 6) {
      setError("Kata sandi minimal terdiri dari 6 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    if (!agreeTerms) {
      setError("Anda harus menyetujui ketentuan absensi organisasi.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await register(memberData.npm, email, password);
      if (res.success) {
        setSuccessData(res.data);
      } else {
        setError(res.message || "Gagal mengaktivasi akun.");
      }
    } catch (err) {
      setError("Terjadi kesalahan sistem saat memproses aktivasi.");
    } finally {
      setLoading(false);
    }
  };

  // Password strength helper
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 8) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  };

  const strength = getPasswordStrength();

  // Success View after activation
  if (successData) {
    return (
      <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm text-center animate-in zoom-in-95 duration-200">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
          Aktivasi Berhasil!
        </span>
        <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight mt-3 mb-2">
          Selamat Datang, {successData.nama}!
        </h2>
        <p className="text-xs sm:text-sm text-[#7a7a7a] leading-relaxed max-w-sm mx-auto mb-6">
          Akun Anda telah terhubung dengan Data Master UKM SPP. Tautan verifikasi email telah dikirimkan ke <strong className="text-[#1d1d1f]">{successData.email}</strong>.
        </p>

        <div className="p-4 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] text-left text-xs space-y-2 mb-6">
          <div className="flex justify-between">
            <span className="text-[#7a7a7a]">NPM:</span>
            <span className="font-mono font-semibold text-[#1d1d1f]">{successData.npm}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#7a7a7a]">Jenis Keanggotaan:</span>
            <span className="font-semibold text-[#0C98F4]">Anggota {successData.jenis_anggota}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#7a7a7a]">
              {successData.jenis_anggota === "Tetap" ? "Nomor Anggota:" : "Nomor Unik:"}
            </span>
            <span className="font-mono font-semibold text-[#1d1d1f]">
              {successData.nomor_anggota || successData.nomor_unik}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <Link
            href="/auth/login"
            className="w-full btn-primary py-3.5 text-sm font-semibold shadow-sm min-h-[44px] flex items-center justify-center gap-2"
          >
            <span>Masuk ke Portal Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/auth/verify-email"
            className="text-xs text-[#7a7a7a] hover:text-[#0C98F4] py-2 transition-colors"
          >
            Panduan Verifikasi Email →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm">
      {/* Progress Steps Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#f0f0f0]">
        <div className="flex items-center gap-2">
          <span
            className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
              step === 1 ? "bg-[#0C98F4] text-white" : "bg-emerald-500 text-white"
            }`}
          >
            {step === 1 ? "1" : "✓"}
          </span>
          <span className={`text-xs font-semibold ${step === 1 ? "text-[#1d1d1f]" : "text-[#7a7a7a]"}`}>
            Validasi NPM
          </span>
        </div>
        <span className="w-8 h-[1px] bg-[#d2d2d7]"></span>
        <div className="flex items-center gap-2">
          <span
            className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
              step === 2 ? "bg-[#0C98F4] text-white" : "bg-[#f0f0f0] text-[#7a7a7a]"
            }`}
          >
            2
          </span>
          <span className={`text-xs font-semibold ${step === 2 ? "text-[#1d1d1f]" : "text-[#7a7a7a]"}`}>
            Set Akun
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight">
          {step === 1 ? "Aktivasi Akun Anggota" : "Lengkapi Kredensial Akun"}
        </h2>
        <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
          {step === 1
            ? "Masukkan 13 digit NPM untuk memeriksa data master UKM SPP."
            : "Buat email dan kata sandi untuk login absensi."}
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-3.5 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-in fade-in-50 duration-200">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span>{error}</span>
            {error.includes("sudah memiliki akun") && (
              <div className="mt-1">
                <Link
                  href="/auth/login"
                  className="font-semibold text-[#0C98F4] hover:underline inline-flex items-center gap-1"
                >
                  <span>Langsung Masuk</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= STEP 1: NPM CHECK ================= */}
      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleVerifyNPM();
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
              Nomor Pokok Mahasiswa (NPM USK)
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Contoh: 2308107010045"
                value={npm}
                onChange={(e) => setNpm(e.target.value)}
                className="apple-input w-full px-4 py-3 pl-10 text-sm rounded-xl min-h-[44px]"
                maxLength={13}
                required
              />
              <Search className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <p className="text-[11px] text-[#7a7a7a] mt-1.5">
              Hanya mahasiswa yang telah terdaftar di buku induk Sekum yang dapat melanjutkan.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !npm.trim()}
            className="w-full btn-primary py-3.5 text-sm font-semibold shadow-sm min-h-[44px] flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? "Memverifikasi Master Data..." : "Periksa & Lanjutkan"}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>

          {/* Helper Sample for Testing */}
          <div className="pt-4 border-t border-[#f0f0f0] text-[11px] text-[#7a7a7a] text-center">
            <span>Contoh NPM belum aktivasi: </span>
            <button
              type="button"
              onClick={() => {
                setNpm("2308107010045");
                handleVerifyNPM("2308107010045");
              }}
              className="text-[#0C98F4] font-semibold hover:underline font-mono"
            >
              2308107010045 (Anggota Muda)
            </button>
          </div>
        </form>
      )}

      {/* ================= STEP 2: COMPLETE PROFILE ================= */}
      {step === 2 && memberData && (
        <form onSubmit={handleCompleteActivation} className="space-y-4">
          
          {/* Confirmed Member Identity Card */}
          <div className="p-4 rounded-2xl bg-blue-50/80 border border-[#0C98F4]/30 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#0C98F4] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Data Terverifikasi
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0C98F4] text-white">
                Anggota {memberData.jenis_anggota}
              </span>
            </div>

            <div className="text-xs">
              <p className="font-bold text-sm text-[#1d1d1f]">{memberData.nama}</p>
              <p className="text-[#555555]">
                {memberData.fakultas} • {memberData.jurusan}
              </p>
              <p className="text-[11px] text-[#0C98F4] font-mono mt-1 font-medium">
                {memberData.jenis_anggota === "Tetap" ? "No. Anggota: " : "No. Unik: "}
                {memberData.nomor_anggota || memberData.nomor_unik}
              </p>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
              Alamat Email Aktif
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="nama@usk.ac.id atau email@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="apple-input w-full px-4 py-3 pl-10 text-sm rounded-xl min-h-[44px]"
                required
              />
              <Mail className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
              Buat Kata Sandi Baru
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Minimal 6 karakter..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="apple-input w-full px-4 py-3 pl-10 pr-10 text-sm rounded-xl min-h-[44px]"
                required
              />
              <Lock className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a7a7a] hover:text-[#1d1d1f] p-1"
                aria-label="Toggle password"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Strength indicator */}
            {password && (
              <div className="mt-1.5 flex items-center gap-1.5">
                <div className="flex-1 h-1 bg-[#f0f0f0] rounded-full overflow-hidden flex gap-0.5">
                  <div className={`h-full flex-1 ${strength >= 1 ? "bg-red-500" : ""}`}></div>
                  <div className={`h-full flex-1 ${strength >= 2 ? "bg-amber-500" : ""}`}></div>
                  <div className={`h-full flex-1 ${strength >= 3 ? "bg-emerald-500" : ""}`}></div>
                  <div className={`h-full flex-1 ${strength >= 4 ? "bg-emerald-600" : ""}`}></div>
                </div>
                <span className="text-[10px] text-[#7a7a7a]">
                  {strength <= 1 && "Lemah"}
                  {strength === 2 && "Sedang"}
                  {strength === 3 && "Kuat"}
                  {strength >= 4 && "Sangat Kuat"}
                </span>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
              Ulangi Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Ketik ulang kata sandi..."
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="apple-input w-full px-4 py-3 pl-10 text-sm rounded-xl min-h-[44px]"
                required
              />
              <Lock className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Agreement */}
          <label className="flex items-start gap-2 text-xs text-[#555555] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-0.5 rounded border-[#d2d2d7] text-[#0C98F4] focus:ring-[#0C98F4] w-4 h-4"
            />
            <span>
              Saya menyatakan bahwa data ini benar dan bersedia mematuhi aturan presensi UKM SPP USK.
            </span>
          </label>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn-secondary px-4 py-3 text-xs font-semibold min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary py-3.5 text-sm font-semibold shadow-sm min-h-[44px] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Menyimpan Akun..." : "Selesaikan Aktivasi Akun"}
            </button>
          </div>
        </form>
      )}

      {/* Footer login link */}
      <div className="mt-6 text-center text-xs text-[#7a7a7a]">
        Sudah memiliki akun aktif?{" "}
        <Link
          href="/auth/login"
          className="font-semibold text-[#0C98F4] hover:underline"
        >
          Masuk di sini
        </Link>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-sm text-[#7a7a7a]">Memuat formulir aktivasi...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
