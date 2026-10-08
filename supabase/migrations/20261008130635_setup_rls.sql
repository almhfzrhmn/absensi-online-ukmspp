-- ============================================
-- HELPER: CHECK ADMIN
-- ============================================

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
        AND role = 'admin'
    );
$$;


-- ============================================
-- ENABLE RLS
-- ============================================

ALTER TABLE public.anggota ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.akun ENABLE ROW LEVEL SECURITY;


-- ============================================
-- AKUN
-- ============================================

CREATE POLICY "akun_select_own"
ON public.akun
FOR SELECT
TO authenticated
USING (
    auth_user_id = auth.uid()
    OR public.is_admin()
);


CREATE POLICY "akun_admin_insert"
ON public.akun
FOR INSERT
TO authenticated
WITH CHECK (
    public.is_admin()
);


CREATE POLICY "akun_admin_update"
ON public.akun
FOR UPDATE
TO authenticated
USING (
    public.is_admin()
    OR auth_user_id = auth.uid()
)
WITH CHECK (
    public.is_admin()
    OR auth_user_id = auth.uid()
);


CREATE POLICY "akun_admin_delete"
ON public.akun
FOR DELETE
TO authenticated
USING (
    public.is_admin()
);


-- ============================================
-- ANGGOTA
-- ============================================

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


CREATE POLICY "anggota_admin_insert"
ON public.anggota
FOR INSERT
TO authenticated
WITH CHECK (
    public.is_admin()
);


CREATE POLICY "anggota_admin_delete"
ON public.anggota
FOR DELETE
TO authenticated
USING (
    public.is_admin()
);