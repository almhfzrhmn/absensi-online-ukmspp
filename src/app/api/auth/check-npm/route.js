import { NextResponse } from "next/server";
import { findMemberByNPM, generateNomorUnik } from "@/lib/data/master-members";

export async function POST(request) {
  try {
    const body = await request.json();
    const { npm } = body;

    if (!npm || typeof npm !== "string" || npm.trim() === "") {
      return NextResponse.json(
        {
          success: false,
          error_code: "NPM_REQUIRED",
          message: "NPM wajib diisi untuk verifikasi data master.",
        },
        { status: 400 }
      );
    }

    const cleanNpm = npm.trim();

    // Check against master members database
    const member = findMemberByNPM(cleanNpm);

    if (!member) {
      return NextResponse.json(
        {
          success: false,
          error_code: "MEMBER_NOT_FOUND",
          message:
            "NPM tidak ditemukan pada Data Master Anggota UKM SPP. Pastikan Anda telah terdaftar sebagai calon/anggota di kepengurusan Sekum.",
        },
        { status: 404 }
      );
    }

    if (member.has_account) {
      return NextResponse.json(
        {
          success: false,
          error_code: "ACCOUNT_ALREADY_EXISTS",
          message:
            "NPM ini sudah memiliki akun aktif. Silakan masuk menggunakan email atau NPM Anda pada halaman login.",
          data: {
            nama: member.nama,
            npm: member.npm,
            has_account: true,
          },
        },
        { status: 409 }
      );
    }

    // Auto calculate nomor unik if Anggota Muda
    const calculatedNomorUnik =
      member.nomor_unik || (member.jenis_anggota === "Muda" ? generateNomorUnik(member.npm) : null);

    return NextResponse.json(
      {
        success: true,
        message: "Data anggota ditemukan dan siap diaktivasi.",
        data: {
          id_internal: member.id_internal,
          nama: member.nama,
          npm: member.npm,
          jenis_anggota: member.jenis_anggota,
          nomor_anggota: member.nomor_anggota,
          nomor_unik: calculatedNomorUnik,
          fakultas: member.fakultas,
          jurusan: member.jurusan,
          siabang: member.siabang,
          bidang_diambil: member.bidang_diambil,
          status_keanggotaan: member.status_keanggotaan,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error_code: "SERVER_ERROR",
        message: "Terjadi kesalahan sistem saat memvalidasi NPM.",
      },
      { status: 500 }
    );
  }
}
