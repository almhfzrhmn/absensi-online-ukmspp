/**
 * Master Data Anggota UKM SPP / PP USK
 * Sumber data kebenaran organisasi (Master Data Anggota)
 * Sesuai aturan PRD:
 * - BR-01: Hanya anggota pada data master yang dapat membuat/mengaktivasi akun.
 * - BR-10: Nomor Unik anggota muda dibentuk dari 4 digit depan NPM + 2 digit akhir NPM.
 */

export const INITIAL_MASTER_MEMBERS = [
  {
    id_internal: "usr-admin-001",
    nama: "Fauzi Sahputra",
    npm: "2301001010032",
    email: "putra@gmail.com",
    jenis_anggota: "Tetap",
    nomor_anggota: "PP/29.1159.24/USK",
    nomor_unik: null,
    fakultas: "Ekonomi dan Bisnis",
    jurusan: "Manajemen Perusahaan",
    siabang: "SIABANG 29",
    no_hp: "081269001123",
    bidang_diambil: "Pengurus Harian (Sekretaris Umum)",
    status_keanggotaan: "Aktif",
    role: "admin",
    has_account: true,
  },
  {
    id_internal: "usr-member-002",
    nama: "M. Syahidal Akbar",
    npm: "2208107010045",
    email: "almahfuzh@mhs.usk.ac.id",
    jenis_anggota: "Tetap",
    nomor_anggota: "PP/28.1133.23/USK",
    nomor_unik: null,
    fakultas: "MIPA",
    jurusan: "Informatika",
    siabang: "SIABANG 28",
    no_hp: "081370889911",
    bidang_diambil: "Musik Modern",
    status_keanggotaan: "Aktif",
    role: "anggota",
    has_account: true,
  },
  {
    id_internal: "usr-member-003",
    nama: "Roman",
    npm: "2208107010016",
    email: "almahfuzh@mhs.usk.ac.id",
    jenis_anggota: "Tetap",
    nomor_anggota: "PP/28.1133.23/USK",
    nomor_unik: null,
    fakultas: "MIPA",
    jurusan: "Informatika",
    siabang: "SIABANG 28",
    no_hp: "081370889911",
    bidang_diambil: "Musik Modern",
    status_keanggotaan: "Aktif",
    role: "anggota",
    has_account: true,
  },
  {
    id_internal: "usr-member-004",
    nama: "Dek Oji",
    npm: "2208107010045",
    email: "fakhrurrazi@mhs.usk.ac.id",
    jenis_anggota: "Tetap",
    nomor_anggota: "PP/30.1200.26/USK",
    nomor_unik: null,
    fakultas: "Pertanian",
    jurusan: "Peternakan",
    siabang: "SIABANG 30",
    no_hp: "081370889911",
    bidang_diambil: [
      "Musik Modern",
      "Musik Tradisi"
    ],
    status_keanggotaan: "Aktif",
    role: "anggota",
    has_account: true,
  },
  {
    id_internal: "usr-member-005",
    nama: "Saif Zardaan",
    npm: "2208107010045",
    email: "saif@mhs.usk.ac.id",
    jenis_anggota: "Muda",
    nomor_anggota: null,
    nomor_unik: null,
    fakultas: "Pertanian",
    jurusan: "Peternakan",
    siabang: "SIABANG 31",
    no_hp: "081370889911",
    bidang_diambil: [
      "Musik Modern",
      "Musik Tradisi"
    ],
    status_keanggotaan: "Aktif",
    role: "anggota",
    has_account: false,
  },
  {
    id_internal: "usr-member-006",
    nama: "Aisyah Zubaini",
    npm: "2603101110369",
    email: "aisyah@mhs.usk.ac.id",
    jenis_anggota: "Muda",
    nomor_anggota: null,
    nomor_unik: null,
    fakultas: "Hukum",
    jurusan: "Ilmu Hukum",
    siabang: "SIABANG 31",
    no_hp: "081370889911",
    bidang_diambil: "Tari",
    status_keanggotaan: "Aktif",
    role: "anggota",
    has_account: false,
  },
  
];

/**
 * Generate nomor unik otomatis untuk anggota muda
 * Formula: 4 digit depan NPM + 2 digit belakang NPM
 */
export function generateNomorUnik(npm) {
  if (!npm || npm.length < 6) return null;
  const cleaned = npm.trim();
  const front = cleaned.slice(0, 4);
  const back = cleaned.slice(-2);
  return `${front}${back}`;
}

/**
 * Cari anggota berdasarkan NPM
 */
export function findMemberByNPM(npm) {
  if (!npm) return null;
  const cleanNpm = npm.trim();
  return INITIAL_MASTER_MEMBERS.find((m) => m.npm === cleanNpm) || null;
}
