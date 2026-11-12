CREATE TYPE public.status_kehadiran_enum as ENUM(
    'hadir',
    'izin',
    'sakit',
    'tanpa keterangan'
);

ALTER TABLE public.absensi
ALTER COLUMN status_kehadiran
TYPE public.status_kehadiran_enum
USING lower(status_kehadiran)::public.status_kehadiran_enum;