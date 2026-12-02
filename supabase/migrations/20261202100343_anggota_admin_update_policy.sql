DROP POLICY IF EXISTS "anggota_admin_update" ON public.anggota;
CREATE POLICY "anggota_admin_update"
ON public.anggota
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());