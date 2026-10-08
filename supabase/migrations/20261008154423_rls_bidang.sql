-- ==================================
-- FUNGSI IS_ADMIN()
-- ==================================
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
        AND role = 'Admin'
    );
$$;

-- ===============================
-- TAMBAH RLS
-- ===============================
ALTER TABLE public.bidang ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subbidang ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anggota_bidang ENABLE ROW LEVEL SECURITY;


-- =============================
-- BIDANG
-- ==============================
CREATE POLICY "bidang_select_authenticated"
ON public.bidang
FOR SELECT
TO authenticated
USING(true);

CREATE POLICY "bidang_admin_insert"
ON public.bidang
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

CREATE POLICY "bidang_admin_update"
ON public.bidang
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "bidang_admin_delete"
ON public.bidang
FOR DELETE
TO authenticated
USING (public.is_admin());


-- =============================
-- SUB-BIDANG
-- ==============================
CREATE POLICY "subbidang_select_authenticated"
ON public.subbidang
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "subbidang_admin_insert"
ON public.subbidang
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

CREATE POLICY "subbidang_admin_update"
ON public.subbidang
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "subbidang_admin_delete"
ON public.subbidang
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================
-- ANGGOTA BIDANG
-- ============================================

CREATE POLICY "anggota_bidang_select"
ON public.anggota_bidang
FOR SELECT
TO authenticated
USING (
    public.is_admin()
    OR EXISTS (
        SELECT 1
        FROM public.akun
        WHERE akun.id_internal = anggota_bidang.id_internal
        AND akun.auth_user_id = auth.uid()
    )
);

CREATE POLICY "anggota_bidang_admin_insert"
ON public.anggota_bidang
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

CREATE POLICY "anggota_bidang_admin_update"
ON public.anggota_bidang
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "anggota_bidang_admin_delete"
ON public.anggota_bidang
FOR DELETE
TO authenticated
USING (public.is_admin());