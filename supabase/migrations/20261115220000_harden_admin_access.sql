-- Hardening akses admin.
-- 1) is_admin() sebelumnya membandingkan role = 'Admin' (case-sensitive),
--    padahal enum role berisi 'admin' -> admin bisa dianggap bukan admin.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.akun
        WHERE auth_user_id = auth.uid()
        AND lower(role::text) = 'admin'
    );
$$;

-- 2) User biasa tidak boleh meng-update baris akun miliknya sendiri,
--    karena itu bisa dipakai untuk menaikkan role menjadi admin.
DROP POLICY IF EXISTS "akun_admin_update" ON public.akun;
CREATE POLICY "akun_admin_update"
ON public.akun
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 3) RLS untuk agenda & absensi (tabel ini belum punya RLS).
--    Baca: semua user login. Tulis: hanya admin (API memakai service role).
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "agenda_select_authenticated" ON public.agenda;
CREATE POLICY "agenda_select_authenticated"
ON public.agenda
FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "agenda_admin_write" ON public.agenda;
CREATE POLICY "agenda_admin_write"
ON public.agenda
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

ALTER TABLE public.absensi ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "absensi_select_own_or_admin" ON public.absensi;
CREATE POLICY "absensi_select_own_or_admin"
ON public.absensi
FOR SELECT
TO authenticated
USING (
    public.is_admin()
    OR EXISTS (
        SELECT 1
        FROM public.akun
        WHERE akun.id_internal = absensi.id_internal
        AND akun.auth_user_id = auth.uid()
    )
);

DROP POLICY IF EXISTS "absensi_admin_write" ON public.absensi;
CREATE POLICY "absensi_admin_write"
ON public.absensi
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());
