-- ====================
-- BIDANG
-- ===================

INSERT INTO public.bidang(nama_bidang)
VALUES
    ('Bidang Tari'),
    ('Bidang Musik Tradisi'),
    ('Bidang Musik Modern'),
    ('Bidang Multimedia')
ON CONFLICT (nama_bidang) DO NOTHING;

-- ====================
-- SUB-BIDANG
-- ===================
INSERT INTO public.subbidang(id_bidang, nama_subbidang)
SELECT b.id_bidang, s.nama_subbidang
FROM (
    VALUES
        ('Bidang Musik Tradisi', 'Rapai'),
        ('Bidang Musik Tradisi', 'Serune Kalee'),
        ('Bidang Musik Tradisi', 'Geunderang'),
        ('Bidang Musik Modern', 'Vokal'),
        ('Bidang Musik Modern', 'Drum'),
        ('Bidang Musik Modern', 'Bass'),
        ('Bidang Musik Modern', 'Gitar'),
        ('Bidang Musik Modern', 'Lainnya'),
        ('Bidang Multimedia', 'Fotografi'),
        ('Bidang Multimedia', 'Desain')
) AS s(nama_bidang, nama_subbidang)
JOIN public.bidang b
    ON b.nama_bidang = s.nama_bidang
ON CONFLICT (id_bidang, nama_subbidang) DO NOTHING;