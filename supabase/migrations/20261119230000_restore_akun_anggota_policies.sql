-- Restore policy RLS akun & anggota yang hilang di database live.
-- Kondisi live: akun hanya punya policy UPDATE, anggota tidak punya policy
-- sama sekali -> semua query dari browser (role authenticated) balik 200 + [].
-- Idempotent: aman dijalankan berulang.

-- ============================================
-- AKUN
-- ============================================

DROP POLICY IF EXISTS "akun_select_own" ON public.akun;
CREATE POLICY "akun_select_own"
ON public.akun
FOR SELECT
TO authenticated
USING (
    auth_user_id = auth.uid()
    OR public.is_admin()
);

DROP POLICY IF EXISTS "akun_admin_insert" ON public.akun;
CREATE POLICY "akun_admin_insert"
ON public.akun
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "akun_admin_delete" ON public.akun;
CREATE POLICY "akun_admin_delete"
ON public.akun
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================
-- ANGGOTA
-- ============================================

DROP POLICY IF EXISTS "anggota_select" ON public.anggota;
CREATE POLICY "anggota_select"
ON public.anggota
FOR SELECT
TO authenticated
USING (
    public.is_admin()
    OR EXISTS (
        SELECT 1
        FROM public.akun
        WHERE akun.id_internal = anggota.id_internal
        AND akun.auth_user_id = auth.uid()
    )
);

DROP POLICY IF EXISTS "anggota_update_own" ON public.anggota;
CREATE POLICY "anggota_update_own"
ON public.anggota
FOR UPDATE
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.akun
        WHERE akun.id_internal = anggota.id_internal
        AND akun.auth_user_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.akun
        WHERE akun.id_internal = anggota.id_internal
        AND akun.auth_user_id = auth.uid()
    )
);

DROP POLICY IF EXISTS "anggota_admin_insert" ON public.anggota;
CREATE POLICY "anggota_admin_insert"
ON public.anggota
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "anggota_admin_delete" ON public.anggota;
CREATE POLICY "anggota_admin_delete"
ON public.anggota
FOR DELETE
TO authenticated
USING (public.is_admin());
