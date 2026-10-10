

-- Tambahkan primary key baru
ALTER TABLE public.anggota_bidang
ADD COLUMN id_anggota_bidang uuid
DEFAULT gen_random_uuid();

-- Jadikan kolom baru sebagai primary key
ALTER TABLE public.anggota_bidang
ADD CONSTRAINT anggota_bidang_pkey
PRIMARY KEY (id_anggota_bidang);

-- Tambahkan referensi bidang
ALTER TABLE public.anggota_bidang
ADD COLUMN id_bidang uuid;

-- Subbidang sekarang opsional
ALTER TABLE public.anggota_bidang
ALTER COLUMN id_subbidang DROP NOT NULL;

-- Bidang wajib diisi
ALTER TABLE public.anggota_bidang
ALTER COLUMN id_bidang SET NOT NULL;

-- Foreign key ke tabel bidang
ALTER TABLE public.anggota_bidang
ADD CONSTRAINT anggota_bidang_id_bidang_fkey
FOREIGN KEY (id_bidang)
REFERENCES public.bidang(id_bidang)
ON DELETE CASCADE;

-- Cegah relasi bidang langsung yang duplikat
CREATE UNIQUE INDEX anggota_bidang_direct_unique
ON public.anggota_bidang (id_internal, id_bidang)
WHERE id_subbidang IS NULL;

-- Cegah relasi subbidang yang duplikat
CREATE UNIQUE INDEX anggota_bidang_sub_unique
ON public.anggota_bidang (id_internal, id_subbidang)
WHERE id_subbidang IS NOT NULL;

CREATE OR REPLACE FUNCTION public.validate_anggota_bidang()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.id_subbidang IS NOT NULL
       AND NOT EXISTS (
           SELECT 1
           FROM public.subbidang s
           WHERE s.id_subbidang = NEW.id_subbidang
             AND s.id_bidang = NEW.id_bidang
       )
    THEN
        RAISE EXCEPTION
            'Subbidang tidak termasuk dalam bidang yang dipilih';
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_validate_anggota_bidang
BEFORE INSERT OR UPDATE ON public.anggota_bidang
FOR EACH ROW
EXECUTE FUNCTION public.validate_anggota_bidang();