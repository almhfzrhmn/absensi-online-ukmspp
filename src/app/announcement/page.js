"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import SubNavbar from "@/src/components/SubNavbar";
import Footer from "@/src/components/Footer";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Clock,
  Search,
} from "lucide-react";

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

export default function AnnouncementListPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    let ignore = false;

    (async () => {
      try {
        const res = await fetch("/api/pengumuman");
        const body = await res.json();
        if (!res.ok || !body.success) {
          throw new Error(body.message || "Gagal memuat pengumuman.");
        }
        if (!ignore) {
          setAnnouncements(body.data || []);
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
  }, [user]);

  const filtered = announcements.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.judul_pengumuman?.toLowerCase().includes(q) ||
      item.isi_pengumuman?.toLowerCase().includes(q)
    );
  });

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

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <div className="space-y-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a7a7a] hover:text-[#1d1d1f] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Dashboard</span>
          </Link>

          <div className="flex items-center gap-2 text-[#0C98F4] text-xs font-semibold uppercase tracking-wider">
            <Bell className="w-4 h-4" />
            <span>Informasi Resmi UKM SPP</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
            Pengumuman Anggota
          </h1>
          <p className="text-xs sm:text-sm text-[#7a7a7a]">
            Daftar pemberitahuan terbaru dari Sekretaris Umum & Pengurus UKM SPP USK.
          </p>
        </div>

        <div className="apple-card p-3.5 bg-white border border-[#e5e5ea] rounded-2xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari judul atau isi pengumuman..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="apple-input w-full px-4 py-2.5 pl-10 text-xs rounded-xl min-h-[40px]"
            />
            <Search className="w-4 h-4 text-[#7a7a7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {isLoading ? (
          <div className="apple-card p-12 bg-white border border-[#e5e5ea] rounded-3xl text-center text-xs text-[#7a7a7a] space-y-2">
            <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p>Memuat pengumuman...</p>
          </div>
        ) : errorMsg ? (
          <div className="apple-card p-8 bg-amber-50 border border-amber-200 rounded-3xl text-xs text-amber-900">
            {errorMsg}
          </div>
        ) : filtered.length === 0 ? (
          <div className="apple-card p-12 bg-white border border-[#e5e5ea] rounded-3xl text-center space-y-2">
            <Bell className="w-8 h-8 text-[#7a7a7a] mx-auto opacity-40" />
            <p className="text-sm font-semibold text-[#1d1d1f]">Belum ada pengumuman</p>
            <p className="text-xs text-[#7a7a7a]">
              Pengumuman dari pengurus akan tampil di halaman ini.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => (
              <Link
                key={item.id_pengumuman}
                href={`/announcement/${item.id_pengumuman}`}
                className="block apple-card p-6 sm:p-7 bg-white border border-[#e5e5ea] rounded-3xl hover:border-[#0C98F4]/40 hover:shadow-sm transition-all group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-[#0C98F4]">
                    Sekretaris Umum UKM SPP
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#7a7a7a]">
                    <Clock className="w-3.5 h-3.5" />
                    {formatWaktu(item.created_at)}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] group-hover:text-[#0C98F4] transition-colors mb-2">
                  {item.judul_pengumuman || "Judul pengumuman tidak tersedia"}
                </h2>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed line-clamp-3">
                  {item.isi_pengumuman}
                </p>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0C98F4]">
                  <span>Baca selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
