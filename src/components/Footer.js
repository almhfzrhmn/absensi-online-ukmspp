import Link from "next/link";
import { Shield, MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-[#f5f5f7] border-t border-[#e5e5ea] py-14 sm:py-16 text-[#7a7a7a] text-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-12 border-b border-[#e5e5ea]">
          
          {/* Col 1: Organization Bio */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2 text-[#1d1d1f] font-semibold text-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0C98F4]"></span>
              <span>UKM SPP / PP USK</span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm text-[#7a7a7a]">
              Sistem Informasi Presensi & Manajemen Keanggotaan Unit Kegiatan Mahasiswa Seni & Budaya Universitas Syiah Kuala.
              Dirancang untuk transparansi kehadiran, validasi geolokasi, dan efisiensi pelaporan organisasi.
            </p>
            <div className="pt-2 text-[11px] space-y-1 text-[#555555]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#0C98F4] shrink-0" />
                <span>Gedung Gelanggang Mahasiswa USK, Darussalam, Banda Aceh</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#0C98F4] shrink-0" />
                <span>sekum.ukmspp@usk.ac.id</span>
              </p>
            </div>
          </div>

          {/* Col 2: Akses Anggota */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-3 text-xs tracking-tight">Akses Anggota</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/auth/login" className="hover:text-[#0C98F4] transition-colors">
                  Masuk ke Portal
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="hover:text-[#0C98F4] transition-colors">
                  Aktivasi Akun Baru
                </Link>
              </li>
              <li>
                <Link href="/auth/forgot-password" className="hover:text-[#0C98F4] transition-colors">
                  Lupa Kata Sandi
                </Link>
              </li>
              <li>
                <a href="#geolokasi" className="hover:text-[#0C98F4] transition-colors">
                  Panduan GPS Presensi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Informasi Organisasi */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-3 text-xs tracking-tight">Kepengurusan</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#keanggotaan" className="hover:text-[#0C98F4] transition-colors">
                  Data Master Anggota
                </a>
              </li>
              <li>
                <a href="#keanggotaan" className="hover:text-[#0C98F4] transition-colors">
                  Anggota Tetap & Muda
                </a>
              </li>
              <li>
                <a href="#fitur" className="hover:text-[#0C98F4] transition-colors">
                  Kebijakan Izin & Batas SP
                </a>
              </li>
              <li>
                <a href="#agenda" className="hover:text-[#0C98F4] transition-colors">
                  Jadwal Agenda Kegiatan
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Keamanan & Universitas */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-3 text-xs tracking-tight">Universitas & Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://usk.ac.id"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0C98F4] transition-colors inline-flex items-center gap-1"
                >
                  <span>Portal USK</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              </li>
              <li>
                <span className="text-[#999999]">Geofencing Radius 200m</span>
              </li>
              <li>
                <span className="text-[#999999]">Supabase SSR & RLS</span>
              </li>
              <li>
                <span className="text-[#999999]">Next.js App Router v16</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#888888]">
          <p>© 2026 UKM SPP / PP Universitas Syiah Kuala. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <span>Privasi Data Master</span>
            <span>Aturan Presensi</span>
            <span>Bantuan Sekum</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
