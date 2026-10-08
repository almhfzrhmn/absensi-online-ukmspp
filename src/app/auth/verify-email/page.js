"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck, CheckCircle2, ArrowRight, RotateCcw, AlertCircle } from "lucide-react";

export default function VerifyEmailPage() {
  const [resendStatus, setResendStatus] = useState("idle"); // 'idle' | 'sending' | 'sent'

  const handleResend = () => {
    setResendStatus("sending");
    setTimeout(() => {
      setResendStatus("sent");
    }, 1000);
  };

  return (
    <div className="apple-card p-6 sm:p-8 bg-white border border-[#e5e5ea] rounded-3xl shadow-sm text-center">
      <div className="w-14 h-14 rounded-full bg-blue-50 text-[#0C98F4] flex items-center justify-center mx-auto mb-4">
        <MailCheck className="w-8 h-8" />
      </div>

      <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider">
        Verifikasi Akun
      </span>

      <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight mt-3 mb-2">
        Periksa Kotak Masuk Email Anda
      </h2>

      <p className="text-xs sm:text-sm text-[#7a7a7a] leading-relaxed max-w-sm mx-auto mb-6">
        Sesuai aturan keamanan PRD (FR-AUTH-03), email wajib diverifikasi sebelum akun anggota dapat digunakan sepenuhnya untuk absensi online.
      </p>

      {/* Instructions list */}
      <div className="p-4 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] text-left text-xs space-y-2.5 mb-6 text-[#555555]">
        <div className="flex items-start gap-2">
          <span className="w-4 h-4 rounded-full bg-[#0C98F4] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
            1
          </span>
          <span>Buka email masuk dari <strong>UKM SPP USK Presensi</strong>.</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="w-4 h-4 rounded-full bg-[#0C98F4] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
            2
          </span>
          <span>Klik tombol <strong>Konfirmasi Email / Verifikasi Akun</strong>.</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="w-4 h-4 rounded-full bg-[#0C98F4] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
            3
          </span>
          <span>Kembali ke halaman ini dan masuk dengan akun Anda.</span>
        </div>
      </div>

      {resendStatus === "sent" && (
        <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-center gap-1.5 animate-in fade-in-50">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Email verifikasi telah dikirim ulang!</span>
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-col gap-2.5">
        <Link
          href="/auth/login"
          className="w-full btn-primary py-3.5 text-sm font-semibold shadow-sm min-h-[44px] flex items-center justify-center gap-2"
        >
          <span>Sudah Verifikasi? Masuk Sekarang</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <button
          type="button"
          onClick={handleResend}
          disabled={resendStatus === "sending" || resendStatus === "sent"}
          className="btn-secondary py-3 text-xs font-semibold min-h-[40px] flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{resendStatus === "sending" ? "Mengirim Ulang..." : "Kirim Ulang Email Verifikasi"}</span>
        </button>
      </div>
    </div>
  );
}
