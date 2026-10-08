-- ENUMS

CREATE TYPE jenis_anggota as enum (
    'Tetap',
    'Muda'
);

CREATE TYPE status_keanggotaan as enum (
    'Aktif',
    'Tidak Aktif',
    'Alumni'
);

CREATE TYPE role as enum (
    'admin',
    'anggota'
);

CREATE TYPE bidang_diambil as enum (
    'Bidang Tari',
    'Bidang Musik Tradisi',
    'Bidang Musik Modern',
    'Bidang Multimedia'
);