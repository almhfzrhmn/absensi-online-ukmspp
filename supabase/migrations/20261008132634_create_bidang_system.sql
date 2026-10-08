-- =======================
-- BIDANG
-- =======================

CREATE TABLE public.bidang(
    id_bidang uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
    nama_bidang varchar(100) NOT NULL UNIQUE,
    created_at timestamptz NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ========================
-- SUB BIDANG
-- ========================
CREATE TABLE public.subbidang(
    id_subbidang uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
    id_bidang uuid NOT NULL,
    nama_subbidang varchar(100) NOT NULL,
    created_at timestamptz NOT NULL DEFAULT timezone('utc'::text, now()),

    CONSTRAINT subbidang_id_bidang_fkey
        FOREIGN KEY (id_bidang)
        REFERENCES public.bidang(id_bidang)
        ON DELETE CASCADE,

    CONSTRAINT subbidang_id_bidang_nama_subbidang_unique
        UNIQUE (id_bidang, nama_subbidang)
);

-- =========================
-- ANGGOTA BIDANG
-- =========================
CREATE TABLE public.anggota_bidang(
    id_internal uuid NOT NULL,
    id_subbidang uuid NOT NULL,
    created_at timestamptz NOT NULL DEFAULT timezone('utc'::text, now()),

    CONSTRAINT anggota_bidang_pkey
        PRIMARY KEY (id_internal, id_subbidang),

    CONSTRAINT anggota_bidang_id_internal_fkey
        FOREIGN KEY (id_internal)
        REFERENCES public.anggota(id_internal)
        ON DELETE CASCADE,

    CONSTRAINT anggota_bidang_id_subbidang_fkey
        FOREIGN KEY (id_subbidang)
        REFERENCES public.subbidang(id_subbidang)
        ON DELETE CASCADE
);

ALTER TABLE public.anggota
DROP COLUMN IF EXISTS bidang_diambil;