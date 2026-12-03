ALTER TABLE public.pengumuman ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "User login dapat membaca pengumuman" ON public.pengumuman;
CREATE POLICY "User login dapat membaca pengumuman"
ON public.pengumuman
FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Admin dapat kelola pengumuman" ON public.pengumuman;
CREATE POLICY "Admin dapat kelola pengumuman"
ON public.pengumuman
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());