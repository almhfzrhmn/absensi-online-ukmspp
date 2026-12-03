import "./globals.css";
import Providers from "@/src/components/Providers";

export const metadata = {
  title: "Sistem Absensi Online UKM SPP / PP USK",
  description:
    "Aplikasi absensi resmi anggota Unit Kegiatan Mahasiswa Seni dan Budaya Universitas Syiah Kuala. Presensi terverifikasi geolokasi dan data master anggota.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-white text-[#1d1d1f] selection:bg-[#0C98F4]/20 selection:text-[#0C98F4]"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
