-- 1 Anggota cuma boleh punya 1 akun
ALTER TABLE akun
ADD CONSTRAINT akun_id_internal_unique
UNIQUE (id_internal);

-- Hubungkan akun dengan supabase auth
ALTER TABLE akun
ADD COLUMN IF NOT EXISTS auth_user_id uuid;

-- Satu akun supabase hanya boleh terhubung dengan satu akun aplikasi
ALTER TABLE akun
ADD CONSTRAINT akun_auth_user_id_unique
UNIQUE (auth_user_id);

-- Relasi ke auth.users
ALTER TABLE akun
ADD CONSTRAINT akun_auth_user_id_fkey
FOREIGN KEY (auth_user_id)
REFERENCES auth.users(id)
ON DELETE CASCADE;