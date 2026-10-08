"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError("Silakan lengkapi Email/NPM dan Kata Sandi.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await login(identifier, password);
      if (res.success) {
        setSuccessMsg(res.message || "Login berhasil!");
        setTimeout(() => {
          if (res.data?.role === "admin") {
            router.push("/dashboard");
          } else {
            router.push("/dashboard");
          }
        }, 600);
      } else {
        setError(res.message || "Gagal masuk. Periksa kembali kredensial Anda.");
      }
    } catch (err) {
      setError("Terjadi kesalahan koneksi server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (demoIdentifier, demoPassword) => {
    setIdentifier(demoIdentifier);
    setPassword(demoPassword);
    setError(null);
  };

  return (
    <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-[#0C98F4]/10 text-[#0C98F4] flex items-center justify-center mx-auto mb-3">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight">
          Masuk ke Portal
        </h2>
        <p className="text-xs sm:text-sm text-[#7a7a7a] mt-1">
          Gunakan Email atau NPM terdaftar pada Data Master UKM SPP.
        </p>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="p-3.5 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in-50 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Error Notification */}
      {error && (
        <div className="p-3.5 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-in fade-in-50 duration-200">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span>{error}</span>
            {error.includes("belum diaktivasi") && (
              <div className="mt-1.5">
                <Link
                  href="/auth/register"
                  className="font-semibold text-[#0C98F4] hover:underline inline-flex items-center gap-1"
                >
                  <span>Aktivasi Akun dengan NPM</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Identifier Input */}
        <div>
          <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
            Email atau NPM
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="contoh: 2208107010012 atau nama@usk.ac.id"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="apple-input w-full px-4 py-3 pl-10 text-sm rounded-xl min-h-[44px]"
              autoComplete="username"
              required
            />
            <User className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Password Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-[#1d1d1f]">
              Kata Sandi
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-xs text-[#0C98F4] hover:underline"
            >
              Lupa sandi?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="apple-input w-full px-4 py-3 pl-10 pr-10 text-sm rounded-xl min-h-[44px]"
              autoComplete="current-password"
              required
            />
            <Lock className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a7a7a] hover:text-[#1d1d1f] p-1 min-h-[36px] min-w-[36px] flex items-center justify-center"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-[#555555]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-[#d2d2d7] text-[#0C98F4] focus:ring-[#0C98F4] w-4 h-4"
            />
            <span>Ingat saya di perangkat ini</span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary py-3.5 text-sm font-semibold shadow-sm min-h-[44px] flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <span>Memverifikasi...</span>
          ) : (
            <>
              <span>Masuk Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Quick Demo Test Buttons */}
      <div className="mt-6 pt-5 border-t border-[#f0f0f0]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#7a7a7a] flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#0C98F4]" />
            Akun Uji Coba Cepat (Demo):
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleQuickDemo("2208107010001", "sekum12345")}
            className="p-2 rounded-xl bg-[#f5f5f7] hover:bg-[#e5e5ea] text-left transition-colors text-[11px]"
          >
            <span className="font-semibold text-[#1d1d1f] block">Sekum (Admin)</span>
            <span className="text-[#7a7a7a] text-[10px] font-mono">NPM: 2208107010001</span>
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo("2208107010012", "anggota12345")}
            className="p-2 rounded-xl bg-[#f5f5f7] hover:bg-[#e5e5ea] text-left transition-colors text-[11px]"
          >
            <span className="font-semibold text-[#1d1d1f] block">Anggota Tetap</span>
            <span className="text-[#7a7a7a] text-[10px] font-mono">NPM: 2208107010012</span>
          </button>
        </div>
      </div>

      {/* Footer link to Activation / Register */}
      <div className="mt-6 text-center text-xs text-[#7a7a7a]">
        Belum memiliki akun aktif?{" "}
        <Link
          href="/auth/register"
          className="font-semibold text-[#0C98F4] hover:underline inline-flex items-center gap-0.5"
        >
          <span>Aktivasi dengan NPM</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
