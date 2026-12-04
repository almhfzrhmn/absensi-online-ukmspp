export const dynamic = "force-dynamic";

import { Suspense } from "react";
import AnggotaListClient from "./_client-page";

export default function AnggotaListPage() {
  return (
    <Suspense fallback={
      <div className="p-12 text-center text-xs text-[#7a7a7a] space-y-2">
        <div className="w-6 h-6 border-2 border-[#0C98F4] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p>Memuat daftar anggota...</p>
      </div>
    }>
      <AnggotaListClient />
    </Suspense>
  );
}