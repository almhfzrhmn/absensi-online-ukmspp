"use client";

import { useState } from "react";
import {
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Smartphone,
  Navigation,
  Calendar,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export default function AttendanceSimulator() {
  const [distanceMode, setDistanceMode] = useState("inside"); // 'inside' (45m) | 'outside' (420m)
  const [status, setStatus] = useState("idle"); // 'idle' | 'locating' | 'success' | 'rejected'
  const [attendanceType, setAttendanceType] = useState("Hadir");

  const centerCoordinates = { lat: 5.5483, lng: 95.3238 }; // Gelanggang USK
  const currentDistance = distanceMode === "inside" ? 45 : 420;
  const radiusLimit = 200;

  const handleSimulateAttendance = () => {
    setStatus("locating");
    setTimeout(() => {
      if (currentDistance <= radiusLimit) {
        setStatus("success");
      } else {
        setStatus("rejected");
      }
    }, 900);
  };

  const handleReset = () => {
    setStatus("idle");
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Device Frame Simulation */}
      <div className="apple-card product-hero-shadow bg-white overflow-hidden border border-[#d2d2d7]/80 rounded-[28px] p-2 sm:p-3">
        
        {/* Phone Top Notch / Status Bar */}
        <div className="bg-[#f5f5f7] rounded-[22px] p-4 sm:p-5 border border-[#e5e5ea]">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#7a7a7a] mb-4">
            <span className="font-semibold text-[#1d1d1f]">08:15 WIB</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>GPS Aktif (Akurasi Tinggi)</span>
            </div>
          </div>

          {/* Agenda Header in App */}
          <div className="bg-white rounded-2xl p-4 border border-[#e5e5ea] mb-4 shadow-sm">
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="px-2 py-0.5 rounded-full bg-[#0C98F4]/10 text-[#0C98F4] text-[10px] font-semibold uppercase tracking-wider">
                Sedang Berlangsung
              </span>
              <span className="text-[11px] text-[#7a7a7a] flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#0C98F4]" />
                08:00 - 11:30 WIB
              </span>
            </div>
            <h4 className="font-semibold text-sm sm:text-base text-[#1d1d1f]">
              Latihan Rutin Tari Ratoh Jaroe
            </h4>
            <p className="text-xs text-[#7a7a7a] mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-red-500 shrink-0" />
              Gelanggang Mahasiswa USK (Pusat Kegiatan)
            </p>
          </div>

          {/* Geolocation Radius Visualizer */}
          <div className="bg-white rounded-2xl p-4 border border-[#e5e5ea] mb-4 shadow-sm">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-[#7a7a7a] font-medium">Validasi Jarak ke Titik Kumpul:</span>
              <span
                className={`font-semibold ${
                  currentDistance <= radiusLimit ? "text-emerald-600" : "text-amber-600"
                }`}
              >
                {currentDistance} meter
              </span>
            </div>

            {/* Distance Bar */}
            <div className="w-full bg-[#f0f0f0] h-2.5 rounded-full overflow-hidden mb-2 relative">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  currentDistance <= radiusLimit ? "bg-emerald-500" : "bg-amber-500"
                }`}
                style={{
                  width: `${Math.min(100, (currentDistance / radiusLimit) * 50)}%`,
                }}
              ></div>
              {/* 200m Marker */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-red-400 z-10"
                style={{ left: "50%" }}
                title="Batas Radius 200m"
              ></div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-[#7a7a7a]">
              <span>Titik Pusat (0m)</span>
              <span className="font-medium text-[#1d1d1f]">Maks Radius 200m</span>
              <span>Luar Radius</span>
            </div>

            {/* Location Switcher for Simulator */}
            <div className="mt-3.5 pt-3 border-t border-[#f0f0f0]">
              <span className="text-[11px] text-[#7a7a7a] block mb-1.5 font-medium">
                Simulasikan Posisi Anda:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDistanceMode("inside");
                    setStatus("idle");
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all min-h-[36px] ${
                    distanceMode === "inside"
                      ? "bg-[#0C98F4] text-white shadow-sm"
                      : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e5e5ea]"
                  }`}
                >
                  Dalam Gelanggang (45m)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDistanceMode("outside");
                    setStatus("idle");
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all min-h-[36px] ${
                    distanceMode === "outside"
                      ? "bg-[#1d1d1f] text-white shadow-sm"
                      : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e5e5ea]"
                  }`}
                >
                  Di Luar Kampus (420m)
                </button>
              </div>
            </div>
          </div>

          {/* Attendance Action & Status Feedback */}
          {status === "idle" && (
            <div className="space-y-3">
              <div className="flex gap-2">
                {["Hadir", "Izin", "Sakit"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setAttendanceType(t)}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all min-h-[40px] ${
                      attendanceType === t
                        ? "bg-[#1d1d1f] text-white"
                        : "bg-white text-[#1d1d1f] border border-[#e5e5ea]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSimulateAttendance}
                className="w-full btn-primary py-3 text-sm font-semibold shadow-md min-h-[44px] flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Kirim Presensi Sekarang</span>
              </button>
            </div>
          )}

          {status === "locating" && (
            <div className="py-6 text-center space-y-2">
              <div className="w-8 h-8 border-3 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-xs font-medium text-[#1d1d1f]">
                Memverifikasi koordinat GPS & radius 200m...
              </p>
            </div>
          )}

          {status === "success" && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2 animate-in zoom-in-95 duration-200">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <div>
                <p className="font-semibold text-sm text-emerald-900">
                  Presensi {attendanceType} Berhasil!
                </p>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Tervalidasi pada jarak 45m dari pusat kegiatan. Data tercatat pada rekap Sekum.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 text-xs font-medium text-emerald-800 hover:underline flex items-center justify-center gap-1 mx-auto min-h-[36px]"
              >
                <RotateCcw className="w-3 h-3" /> Uji Lagi
              </button>
            </div>
          )}

          {status === "rejected" && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-2 animate-in zoom-in-95 duration-200">
              <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto" />
              <div>
                <p className="font-semibold text-sm text-amber-900">
                  Presensi Ditolak (Di Luar Radius)
                </p>
                <p className="text-xs text-amber-700 mt-0.5">
                  Posisi Anda (420m) melebihi batas toleransi 200m dari Gelanggang USK.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 text-xs font-medium text-amber-800 hover:underline flex items-center justify-center gap-1 mx-auto min-h-[36px]"
              >
                <RotateCcw className="w-3 h-3" /> Coba Lagi
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Visual Subtitle Under Device */}
      <p className="text-center text-[11px] text-[#7a7a7a] mt-3">
        Simulator Interaktif: Algoritma validasi GPS server-side menghitung Haversine distance secara presisi.
      </p>
    </div>
  );
}
