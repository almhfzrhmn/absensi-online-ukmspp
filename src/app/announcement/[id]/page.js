"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import SubNavbar from "@/src/components/SubNavbar";
import Footer from "@/src/components/Footer";
import { ArrowLeft, Bell, Clock } from "lucide-react";

function formatWaktu(iso) {
  if (!iso) return "-";
  return `${new Date(iso).toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  })} WIB`;
}

export default function AnnouncementDetailPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const announcementId = params?.id;

  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user || !announcementId) return;
    let ignore = false;

    (async () => {
      try {
        const res = await fetch(`/api/pengumuman/${announcementId}`);
        const body = await res.json();
        if (!res.ok || !body.success) {
          throw new Error(body.message || "Pengumuman tidak ditemukan.");
        }
        if (!ignore) {
          setItem(body.data);
          setErrorMsg(null);
        }
      } catch (err) {
        if (!ignore) setErrorMsg(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [user, announcementId]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f7]">
        <div className="w-8 h-8 border-3 border-[#0C98F4] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <SubNavbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/announcement"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a7a7a] hover:text-[#1d1d1f] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Semua Pengumuman</span>
          </Link>

          <Link
            href="/dashboard"
            className="text-xs font-medium text-[#0C98F4] hover:underline"
          >
            Dashboard
          </Link>
        </div>

        {isLoading ? (
          <div className="apple-card p-12 bg-white border border-[#e5e5ea] rounded-3xl text-center text-xs text-[#7a7a7a] space-y-2">
            <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p>Memuat detail pengumuman...</p>
          </div>
        ) : errorMsg || !item ? (
          <div className="apple-card p-8 bg-red-50 border border-red-200 rounded-3xl text-xs text-red-700 space-y-3">
            <p className="font-semibold">{errorMsg || "Pengumuman tidak ditemukan."}</p>
            <Link href="/announcement" className="underline font-medium inline-block">
              Kembali ke daftar pengumuman
            </Link>
          </div>
        ) : (
          <article className="apple-card p-6 sm:p-10 bg-white border border-[#e5e5ea] rounded-3xl space-y-6 shadow-sm">
            <div className="space-y-3 border-b border-[#e5e5ea] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C98F4]">
                  <Bell className="w-3.5 h-3.5" />
                  <span>Sekretaris Umum UKM SPP</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#7a7a7a]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatWaktu(item.created_at)}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight leading-snug">
                {item.judul_pengumuman || "Judul pengumuman tidak tersedia"}
              </h1>
            </div>

            <div className="text-sm sm:text-base text-[#333336] leading-relaxed whitespace-pre-line">
              {item.isi_pengumuman}
            </div>
          </article>
        )}
      </main>

      <Footer />
    </div>
  );
}
