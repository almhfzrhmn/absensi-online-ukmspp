
CREATE TABLE IF NOT EXISTS public.pengumuman (
    id_pengumuman UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul_pengumuman TEXT NOT NULL,
    isi_pengumuman TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.pengumuman ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO authenticated;

GRANT SELECT ON public.pengumuman TO authenticated;