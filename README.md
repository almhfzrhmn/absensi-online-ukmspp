# Sistem Absensi Online UKM SPP / PP USK

Aplikasi absensi online resmi untuk anggota Unit Kegiatan Mahasiswa Seni dan Budaya (UKM) Seni Putroe Phang, Universitas Syiah Kuala. Memungkinkan presensi yang diverifikasi melalui geolokasi manajemen data anggota, dan rekap kehadiran untuk admin maupun anggota.

## Key Features

- **Authentication** — Registrasi, login, logout, reset password, dan verifikasi email melalui Supabase Auth.
- **Presensi Geolokasi** — Absensi hanya valid dalam radius 200m dari lokasi agenda dan selama jadwal aktif.
- **Manajemen Anggota** — Admin dapat menambah, mengubah, dan mengubah status keanggotaan (Aktif / Tidak Aktif / Alumni).
- **Manajemen Agenda** — Admin membuat dan mengelola jadwal kegiatan dengan koordinat dan radius presensi.
- **Rekap & Export** — Admin dapat melihat rekap kehadiran dan mengekspor ke Excel (.xlsx).
- **Dashboard Anggota** — Lihat riwayat kehadiran, indikator izin bulanan, dan profil data master.
- **Pengumuman** — Admin membuat pengumuman; anggota dapat membaca melalui dashboard.
- **Admin Panel (Refine)** — Sidebar navigasi, CRUD anggota/agenda/pengumuman, dan quick status change per baris tabel.

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router, Turbopack) | 16.3.6 |
| UI Library | React | 19.2.8 |
| Styling | Tailwind CSS | v4 |
| Admin Framework | Refine (@refinedev/core, @refinedev/nextjs-router) | 5.0.12, 7.0.5 |
| Database & Auth | Supabase (@supabase/ssr, @supabase/supabase-js) | — |
| Excel Export | xlsx | 0.18.5 |
| Icons | lucide-react | 1.51.0 |
| Testing | vitest, @testing-library/react | 5.0.3 |
| Linting | ESLint (eslint-config-next) | 9 |

## Prerequisites

Sebelum memulai, pastikan telah menginstal:

- **Node.js** 20 atau lebih tinggi
- **npm**, **pnpm**, **yarn**, atau **bun**
- Akun **Supabase** dengan project yang sudah disiapkan
- **Git**

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/user/absensi-online-ukmspp.git
cd absensi-online-ukmspp
```

### 2. Install Dependencies

```bash
npm install
# atau
pnpm install
# atau
yarn install
```

### 3. Environment Setup

Salin contoh environment file dan konfigurasikan:

```bash
cp .env.example .env
```

Isi variabel berikut di `.env`:

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase | `https://xxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Anon key Supabase | `sb_publishable_xxx` |
| `NEXT_SUPABASE_SERVICE_ROLE_KEY` | Service role key (server-side) | `sb_secret_xxx` |

> **Catatan:** Jangan commit file `.env` ke version control. File ini sudah termasuk dalam `.gitignore`.

### 4. Database Setup

Pastikan migration Supabase sudah diterapkan ke project Anda:

```bash
npx supabase db push --remote --yes
```

Migrasi yang tersedia mencakup:

- `20261007145833_init.sql` — Tabel awal dan enum (jenis_anggota, status_keanggotaan, role, bidang_diambil)
- `20261007203940_setup_akun_auth.sql` — Setup akun dan auth
- `20261008125815_add_role_to_akun.sql` — Tambah role ke tabel akun
- `20261008130635_setup_rls.sql` — Setup Row Level Security
- `20261008131539_seed_data_master.sql` — Seed data master
- `20261008132634_create_bidang_system.sql` — Sistem bidang kesenian
- `20261008134953_seed_bidang.sql` — Seed bidang
- `20261008154423_rls_bidang.sql` — RLS bidang
- `20261010145822_update_schema_anggota_bidang.sql` — Update schema anggota dan bidang
- `20261112162038_create_enum_type.sql` — Buat enum type
- `20261113164425_update_status_kehadiran_enum_type.sql` — Update enum status kehadiran
- `20261115220000_harden_admin_access.sql` — Perketat akses admin
- `20261119230000_restore_akun_anggota_policies.sql` — Restore policy akun dan anggota
- `20261202100343_anggota_admin_update_policy.sql` — Policy update anggota admin
- `20261202103908_rls_pengumuman.sql` — RLS pengumuman
- `20261202110000_create_pengumuman_table.sql` — Tabel pengumuman

### 5. Start Development Server

```bash
npm run dev
# atau
pnpm dev
# atau
yarn dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## Project Structure

```
absensi-online-ukmspp/
├── src/
│   ├── app/
│   │   ├── page.js                     # Halaman utama (landing page)
│   │   ├── layout.js                   # Root layout dengan Providers
│   │   ├── globals.css                 # Tailwind v4 dan design tokens
│   │   ├── dashboard/
│   │   │   └── page.js                 # Dashboard anggota (presensi, riwayat, pengumuman, profil)
│   │   ├── admin/
│   │   │   ├── layout.js               # Admin layout dengan Refine + sidebar
│   │   │   ├── page.js                 # Admin overview
│   │   │   ├── absensi/                # Rekap absensi & export Excel
│   │   │   ├── agenda/                 # CRUD agenda
│   │   │   ├── anggota/                # CRUD anggota (list, create, edit)
│   │   │   ├── announcement/           # Manajemen pengumuman
│   │   │   └── pengumuman/             # CRUD pengumuman
│   │   ├── auth/
│   │   │   ├── login/                  # Halaman login
│   │   │   ├── register/               # Halaman registrasi anggota
│   │   │   └── me/                     # API /api/auth/me
│   │   ├── api/
│   │   │   ├── attendance/             # API presensi (POST & GET)
│   │   │   └── pengumuman/             # API pengumuman
│   │   ├── announcement/
│   │   │   └── [id]/                   # Halaman detail pengumuman
│   │   └── member/                     # (kosong, untuk extensi member)
│   ├── components/
│   │   ├── AttendanceCard.js           # Komponen presensi interaktif
│   │   ├── NPMCheckerCard.js           # Pemeriksa NPM master data
│   │   ├── SubNavbar.js                # Navbar untuk halaman anggota
│   │   ├── Footer.js                   # Footer aplikasi
│   │   └── Providers.js                # Supabase dan auth providers
│   ├── lib/
│   │   ├── refine/
│   │   │   ├── dataProvider.js         # DataProvider Refine (Supabase)
│   │   │   └── authProvider.js         # AuthProvider Refine
│   │   └── auth/
│   │       └── AuthContext.js          # Konteks autentikasi
│   └── proxy.js                        # Session/role guard
├── supabase/
│   └── migrations/
│       └── *.sql                       # Database migrations
├── public/
│   └── favicon.ico
├── next.config.mjs                     # Konfigurasi Next.js
├── eslint.config.mjs                   # Konfigurasi ESLint
├── postcss.config.mjs                  # Konfigurasi PostCSS (Tailwind v4)
├── jsconfig.json                       # Konfigurasi JavaScript
├── vitest.config.mjs                   # Konfigurasi Vitest
├── vitest.setup.js                     # Setup file Vitest
├── package.json                        # Dependensi dan skrip
├── README.md                           # Dokumentasi ini
├── DESIGN.md                           # Design system (Apple-inspired, blue-minimal)
├── PRODUCT-BACKLOG.md                  # Backlog fitur (PB-01 sampai PB-66)
└── IMPLEMENTATION-PLAN.md              # Rencana implementasi
```

## Architecture Overview

### Request Lifecycle

1. Request masuk ke Next.js App Router (`src/app/`)
2. Middleware/guard memeriksa session melalui `/api/auth/me`
3. Halaman admin dibungkus oleh `<Refine>` dengan `dataProvider` dan `authProvider`
4. Data dikirim/diambil dari Supabase melalui `dataProvider.js`
5. Response dikirim ke klien (Server Components atau Client Components)

### Data Flow (Presensi)

```
User klik tombol presensi
    ↓
Browser meminta izin lokasi (Geolocation API)
    ↓
POST /api/attendance dengan koordinat pengguna
    ↓
Server validasi:
  - Session aktif & role anggota
  - Agenda aktif (waktu mulai <= sekarang <= waktu selesai)
  - Jarak <= radius (Haversine <= 200m)
  - Tidak ada absensi ganda (unique constraint member_id + agenda_id)
  - Status anggota = Aktif
    ↓
Simpan record absensi ke tabel absensi
    ↓
Kembalikan status kehadiran (Hadir / Izin / Sakit / Alfa)
```

### Data Flow (Manajemen Anggota Admin)

```
Admin buka /admin/anggota
    ↓
useTable (Refine v5) memanggil dataProvider.getList ke Supabase
    ↓
Tampilkan daftar anggota dengan pagination, filter, dan pencarian
    ↓
Admin klik "Tambah Anggota Baru" → /admin/anggota/create
    ↓
Form divalidasi (NPM unik, format email, wajib diisi)
    ↓
useCreate (Refine v5) menyimpan ke Supabase
    ↓
Redirect kembali ke /admin/anggota
```

### Directory Purpose

| Direktori | Tujuan |
|-----------|--------|
| `src/app/admin/` | Panel admin berbasis Refine (CRUD anggota, agenda, pengumuman, absensi) |
| `src/app/dashboard/` | Dashboard anggota (presensi, riwayat, pengumuman, profil) |
| `src/app/auth/` | Halaman autentikasi (login, register) |
| `src/app/api/` | API routes (attendance, pengumuman, auth/me) |
| `src/app/announcement/` | Halaman detail pengumuman |
| `src/components/` | Komponen UI yang digunakan bersama |
| `src/lib/refine/` | Konfigurasi Refine (dataProvider, authProvider) |
| `src/lib/auth/` | Konteks autentikasi (AuthContext) |
| `supabase/migrations/` | Migrasi database Supabase |

## Environment Variables

### Required

| Variable | Deskripsi | Cara Mendapatkan |
|----------|-----------|------------------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase | Dashboard Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Anon key untuk client-side | Dashboard Supabase → Settings → API |
| `NEXT_SUPABASE_SERVICE_ROLE_KEY` | Service role key untuk server-side | Dashboard Supabase → Settings → API |

### File Contoh (`.env.example`)

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxx
NEXT_SUPABASE_SERVICE_ROLE_KEY=sb_secret_xxx
```

## Available Scripts

| Perintah | Deskripsi |
|----------|-----------|
| `npm run dev` | Menjalankan development server dengan Turbopack |
| `npm run build` | Build produksi Next.js |
| `npm run start` | Menjalankan server produksi |
| `npm run lint` | Menjalankan ESLint untuk pemeriksaan kode |

## Testing

Projek menggunakan **vitest** dengan **@testing-library/react** untuk pengujian frontend.

```bash
# Jalankan semua test
npx vitest run

# Jalankan test dalam mode watch
npx vitest

# Jalankan test dengan coverage
npx vitest run --coverage
```

Konfigurasi Vitest tersedia di `vitest.config.mjs` dan setup di `vitest.setup.js`.

## Deployment

### Vercel (Direkomendasikan)

1. Push kode ke repository GitHub
2. Hubungkan repository ke [Vercel](https://vercel.com)
3. Tambahkan environment variables di dashboard Vercel
4. Deploy otomatis saat ada push ke branch utama

### Manual / VPS

```bash
# Build aplikasi
npm run build

# Jalankan server produksi
npm start
```

Pastikan environment variables sudah dikonfigurasi di environment target.

## Troubleshooting

### Error: "Supabase client not initialized"

Pastikan `.env` sudah dibuat dan semua variabel wajib terisi. Restart development server setelah mengubah `.env`.

### Error: 500 pada `/api/pengumuman`

Pastikan tabel `pengumuman` sudah dibuat di database Supabase melalui migrasi:

```bash
npx supabase db push --remote --yes
```

### Error: ESLint pada React hooks

Beberapa error pre-existing terkait `setState` dalam `useEffect` terdapat di file yang bukan bagian dari fitur anggota. Ini tidak mengakibatkan fungsi utama terganggu.

### Database migration gagal

Pastikan Docker Desktop sedang berjalan untuk lokal development, atau gunakan `--remote` untuk project Supabase production.

## Design System

Projek menggunakan **DESIGN.md** sebagai referensi visual:

- Warna primer: `#0C98F4` (Blue)
- Background utama: `#FFFFFF` (Putih)
- Surface sekunder: `#F5F5F7` (Parchment)
- Surface gelap: `#272729`, `#2A2A2C`, `#252527`
- Teks utama: `#1d1d1f` (Near-black)
- Teks muted: `#7a7a7a`
- Typography: SF Pro Display / SF Pro Text (fallback: system-ui, Inter)
- Border radius: 5px, 8px, 11px, 18px, 9999px (pill)
- Minimum touch target: 44 × 44px
- Tidak ada gradient dekoratif, tidak ada shadow berlebih, tidak ada emoji dekoratif

## Kontribusi

1. Fork repository ini
2. Buat branch fitur: `git checkout -b fitur/nama-fitur`
3. Commit perubahan: `git commit -m "feat: deskripsi perubahan"`
4. Push ke branch: `git push origin fitur/nama-fitur`
5. Buat Pull Request

## Lisensi

Projek ini dikembangkan untuk kebutuhan UKM Seni Putroe Phang, Universitas Syiah Kuala.