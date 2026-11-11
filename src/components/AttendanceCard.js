"use client";

import { useEffect, useState, useCallback } from "react";
import {
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Navigation,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

// Haversine formula to calculate distance between two GPS coordinates in meters
function calculateDistanceInMeters(lat1, lon1, lat2, lon2) {
  if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) return null;
  const R = 6371e3;
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat1 - lat2) * Math.PI) / 180;
  const deltaLambda = ((lon1 - lon2) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) *
    Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

function formatTimeRange(start, end) {
  if (!start) return "";
  try {
    const startDate = new Date(start);
    if (!isNaN(startDate.getTime())) {
      const startTime = startDate.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
      });
      if (end) {
        const endDate = new Date(end);
        const endTime = !isNaN(endDate.getTime())
          ? endDate.toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Jakarta",
            })
          : end;
        return `${startTime} - ${endTime} WIB`;
      }
      return `${startTime} WIB`;
    }
  } catch {
    // Fallback if timestamp is already formatted
  }
  return `${start}${end ? ` - ${end}` : ""}`;
}

export default function AttendanceCard({ agenda: propAgenda, onSuccess }) {
  const [agendas, setAgendas] = useState([]);
  const [selectedAgendaId, setSelectedAgendaId] = useState(null);
  const [loading, setLoading] = useState(Boolean(!propAgenda));
  const [submit, setSubmit] = useState(false);
  const [statusKehadiran, setStatusKehadiran] = useState("Hadir");
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [result, setResult] = useState(null);

  // Fetch active agendas from API
  useEffect(() => {
    let ignore = false;

    if (!propAgenda) {
      async function fetchAgendas() {
        try {
          const res = await fetch("/api/agenda");
          const data = await res.json();

          if (!ignore && res.ok && data.success && Array.isArray(data.data)) {
            setAgendas(data.data);
            if (data.data.length > 0) {
              const active = data.data.find(
                (item) => item.can_attend || item.statusKegiatan === "Berlangsung"
              );
              setSelectedAgendaId(active ? active.id_agenda : data.data[0].id_agenda);
            }
          } else if (!ignore) {
            setErrorMsg(data.message || "Gagal memuat daftar agenda.");
          }
        } catch {
          if (!ignore) {
            setErrorMsg("Tidak dapat terhubung ke server agenda. Periksa koneksi Anda.");
          }
        } finally {
          if (!ignore) {
            setLoading(false);
          }
        }
      }

      fetchAgendas();
    }

    return () => {
      ignore = true;
    };
  }, [propAgenda]);

  const activeAgenda =
    propAgenda || agendas.find((item) => item.id_agenda === selectedAgendaId) || agendas[0] || null;
  const radiusLimit = activeAgenda?.radius_meter || 200;

  // Request user GPS position
  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setErrorMsg("Perangkat atau browser tidak mendukung fitur geolokasi GPS.");
      return;
    }

    setLocationLoading(true);
    setErrorMsg(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy),
        });
        setLocationLoading(false);
      },
      (err) => {
        setLocationLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMsg("Izin GPS ditolak. Silakan aktifkan izin lokasi di pengaturan browser Anda.");
        } else if (err.code === err.TIMEOUT) {
          setErrorMsg("Waktu pencarian lokasi habis. Pastikan sinyal GPS perangkat stabil.");
        } else {
          setErrorMsg("Gagal mengambil titik koordinat GPS. Pastikan GPS perangkat aktif.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  // Calculate live distance if agenda coordinates and user GPS are present
  const liveDistance =
    userLocation && activeAgenda?.latitude_pusat && activeAgenda?.longitude_pusat
      ? calculateDistanceInMeters(
          userLocation.latitude,
          userLocation.longitude,
          activeAgenda.latitude_pusat,
          activeAgenda.longitude_pusat
        )
      : null;

  const isOutsideRadius = liveDistance !== null && liveDistance > radiusLimit;

  const submitAttendancePayload = async (agendaId, status, lat, lng) => {
    try {
      const payload = {
        id_agenda: agendaId,
        status_kehadiran: status,
        latitude_absen: lat,
        longitude_absen: lng,
        waktu_absensi: new Date().toISOString(),
      };

      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setResult(data);
        if (onSuccess) onSuccess(data);
      } else {
        setErrorMsg(data.message || "Absensi gagal dicatat. Silakan coba lagi.");
      }
    } catch {
      setErrorMsg("Terjadi kesalahan saat memproses absensi ke server. Silakan coba lagi.");
    } finally {
      setSubmit(false);
    }
  };

  // Main attendance handler
  const handleAttendance = async (e) => {
    if (e) e.preventDefault();
    if (!activeAgenda) return;

    setErrorMsg(null);
    setResult(null);

    let lat = userLocation?.latitude;
    let lng = userLocation?.longitude;

    if (statusKehadiran === "Hadir") {
      if (!navigator.geolocation) {
        setErrorMsg("Browser tidak mendukung geolocation. Gunakan browser lain atau aktifkan GPS.");
        return;
      }

      if (!lat || !lng) {
        setSubmit(true);
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const currentCoords = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: Math.round(position.coords.accuracy),
            };
            setUserLocation(currentCoords);
            await submitAttendancePayload(
              activeAgenda.id_agenda,
              statusKehadiran,
              currentCoords.latitude,
              currentCoords.longitude
            );
          },
          (err) => {
            setSubmit(false);
            if (err.code === err.PERMISSION_DENIED) {
              setErrorMsg("Izin lokasi ditolak. Silakan izinkan akses lokasi untuk mencatat kehadiran Hadir.");
            } else {
              setErrorMsg("Gagal mengambil lokasi GPS. Silakan coba lagi.");
            }
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
        return;
      }
    }

    setSubmit(true);
    await submitAttendancePayload(activeAgenda.id_agenda, statusKehadiran, lat || null, lng || null);
  };

  const handleReset = () => {
    setResult(null);
    setErrorMsg(null);
  };

  // Loading state
  if (loading) {
    return (
      <div className="w-full max-w-lg mx-auto apple-card bg-white border border-[#e5e5ea] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center shadow-sm">
        <div className="w-8 h-8 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-xs sm:text-sm font-medium text-[#7a7a7a]">Memuat agenda kegiatan...</p>
      </div>
    );
  }

  // Empty state when no agendas exist
  if (!activeAgenda) {
    return (
      <div className="w-full max-w-lg mx-auto apple-card bg-white border border-[#e5e5ea] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center shadow-sm space-y-3">
        <div className="w-12 h-12 rounded-full bg-[#f5f5f7] border border-[#e5e5ea] flex items-center justify-center mx-auto text-[#7a7a7a]">
          <Clock className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-[#1d1d1f]">Belum Ada Agenda Aktif</h3>
        <p className="text-xs text-[#7a7a7a] max-w-sm mx-auto">
          Presensi dibuka saat jadwal kegiatan organisasi berstatus sedang berlangsung.
        </p>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setErrorMsg(null);
            fetch("/api/agenda")
              .then((res) => res.json())
              .then((data) => {
                if (data.success && Array.isArray(data.data)) {
                  setAgendas(data.data);
                  if (data.data.length > 0) setSelectedAgendaId(data.data[0].id_agenda);
                }
              })
              .catch(() => setErrorMsg("Gagal memuat ulang data agenda."))
              .finally(() => setLoading(false));
          }}
          className="btn-secondary px-4 py-2 text-xs font-medium min-h-[44px] inline-flex items-center gap-1.5 mx-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Segarkan Data</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="apple-card bg-white border border-[#e5e5ea] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm space-y-5">
        
        {/* Agenda Selector if multiple agendas exist */}
        {!propAgenda && agendas.length > 1 && (
          <div className="space-y-1.5">
            <label htmlFor="agenda-select" className="text-xs font-semibold text-[#7a7a7a]">
              Pilih Agenda Kegiatan
            </label>
            <div className="relative">
              <select
                id="agenda-select"
                value={selectedAgendaId || ""}
                onChange={(e) => {
                  setSelectedAgendaId(e.target.value);
                  setErrorMsg(null);
                  setResult(null);
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl text-xs sm:text-sm font-medium text-[#1d1d1f] appearance-none pr-9 focus:outline-none focus:ring-1 focus:ring-[#0C98F4]"
              >
                {agendas.map((item) => (
                  <option key={item.id_agenda} value={item.id_agenda}>
                    {item.nama_kegiatan} ({item.statusKegiatan || "Jadwal"})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#7a7a7a] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        )}

        {/* Agenda Header Card */}
        <div className="p-4 bg-[#f5f5f7] rounded-2xl border border-[#e5e5ea] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${
                activeAgenda.can_attend || activeAgenda.statusKegiatan === "Berlangsung"
                  ? "bg-emerald-100 text-emerald-800"
                  : activeAgenda.statusKegiatan === "Selesai"
                  ? "bg-zinc-200 text-zinc-700"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {activeAgenda.statusKegiatan || (activeAgenda.can_attend ? "Sedang Berlangsung" : "Terjadwal")}
            </span>
            <span className="text-xs text-[#7a7a7a] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#0C98F4] shrink-0" />
              <span>
                {activeAgenda.time ||
                  formatTimeRange(activeAgenda.jadwal_mulai, activeAgenda.jadwal_selesai)}
              </span>
            </span>
          </div>

          <h3 className="font-semibold text-base sm:text-lg text-[#1d1d1f] leading-snug">
            {activeAgenda.nama_kegiatan}
          </h3>

          <div className="pt-1 flex flex-wrap items-center justify-between gap-y-1 gap-x-3 text-xs text-[#7a7a7a]">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>{activeAgenda.lokasi || "Gelanggang Mahasiswa USK"}</span>
            </span>
            <span className="text-[11px] font-medium text-[#1d1d1f]">
              Batas Radius: {radiusLimit}m
            </span>
          </div>
        </div>

        {/* Success View */}
        {result ? (
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-semibold text-base text-emerald-900">
                Presensi Berhasil Dicatat
              </h4>
              <p className="text-xs text-emerald-700">
                {result.message || `Status ${statusKehadiran} berhasil diverifikasi dan tersimpan di database.`}
              </p>
              {result.data?.jarak_absen != null && (
                <p className="text-[11px] font-mono text-emerald-800 mt-1">
                  Jarak terverifikasi: {result.data.jarak_absen} meter
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="mt-2 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Kembali ke Formulir</span>
            </button>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleAttendance} className="space-y-4">
            
            {/* Status Kehadiran Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#7a7a7a]">
                Status Kehadiran
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Hadir", "Izin", "Sakit"].map((status) => {
                  const isSelected = statusKehadiran === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => {
                        setStatusKehadiran(status);
                        setErrorMsg(null);
                      }}
                      className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                        isSelected
                          ? "bg-[#1d1d1f] text-white border-[#1d1d1f] shadow-sm"
                          : "bg-white text-[#1d1d1f] border-[#e5e5ea] hover:bg-[#f5f5f7]"
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Geolocation Radius Checker (For Hadir) */}
            {statusKehadiran === "Hadir" && (
              <div className="p-3.5 bg-[#f5f5f7] rounded-xl border border-[#e5e5ea] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#7a7a7a]">Validasi GPS Presensi</span>
                  {userLocation ? (
                    <span
                      className={`font-semibold ${
                        isOutsideRadius ? "text-amber-600" : "text-emerald-600"
                      }`}
                    >
                      {liveDistance !== null ? `${liveDistance} meter` : "Koordinat terbaca"}
                    </span>
                  ) : (
                    <span className="text-[#7a7a7a]">Menunggu koordinat</span>
                  )}
                </div>

                {userLocation ? (
                  <div className="text-[11px] text-[#7a7a7a] flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isOutsideRadius ? "bg-amber-500" : "bg-emerald-500"
                        }`}
                      ></span>
                      <span>
                        {isOutsideRadius
                          ? `Di luar batas toleransi ${radiusLimit}m`
                          : `Dalam radius aman (maks. ${radiusLimit}m)`}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={detectLocation}
                      disabled={locationLoading}
                      className="text-[#0C98F4] font-medium hover:underline p-1"
                    >
                      {locationLoading ? "Memperbarui..." : "Perbarui"}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={detectLocation}
                    disabled={locationLoading}
                    className="w-full min-h-[44px] py-2 px-3 bg-white border border-[#e5e5ea] rounded-lg text-xs font-medium text-[#1d1d1f] hover:bg-[#f0f0f0] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#0C98F4]" />
                    <span>{locationLoading ? "Mendeteksi Lokasi GPS..." : "Deteksi Lokasi GPS Saya"}</span>
                  </button>
                )}
              </div>
            )}

            {/* Explanatory note for Izin / Sakit */}
            {statusKehadiran !== "Hadir" && (
              <div className="p-3 bg-[#f5f5f7] rounded-xl border border-[#e5e5ea] flex items-start gap-2 text-xs text-[#7a7a7a]">
                <ShieldCheck className="w-4 h-4 text-[#0C98F4] shrink-0 mt-0.5" />
                <span>
                  Presensi {statusKehadiran} tidak memerlukan pembatasan radius lokasi GPS. Data akan dicatat ke laporan kehadiran Sekum.
                </span>
              </div>
            )}

            {/* Error Message Alert */}
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1 space-y-1">
                  <p className="font-semibold">Presensi Belum Berhasil</p>
                  <p className="text-amber-800 leading-relaxed">{errorMsg}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submit || locationLoading || (statusKehadiran === "Hadir" && isOutsideRadius)}
              className={`w-full min-h-[44px] py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm ${
                statusKehadiran === "Hadir" && isOutsideRadius
                  ? "bg-zinc-300 text-zinc-500 cursor-not-allowed"
                  : "btn-primary"
              }`}
            >
              {submit ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Mencatat Presensi...</span>
                </>
              ) : (
                <>
                  <Navigation className="w-4 h-4" />
                  <span>
                    {statusKehadiran === "Hadir" && isOutsideRadius
                      ? "Di Luar Radius Presensi"
                      : "Kirim Presensi Sekarang"}
                  </span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
