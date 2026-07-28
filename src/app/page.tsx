import Link from "next/link";
import { NikDecoder } from "@/components/nik-decoder";
import { PROVINCE_COUNT, REGENCY_COUNT } from "@/data/regions";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">
        Baca struktur NIK
      </h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        NIK menyimpan tempat pendaftaran, tanggal lahir, dan jenis kelamin di
        dalam 16 angkanya. Masukkan nomornya untuk melihat bagian-bagian itu.
      </p>

      <div className="mt-8 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
        <NikDecoder />
      </div>

      <div className="mt-6 rounded-lg bg-neutral-50 dark:bg-neutral-900 px-5 py-4 text-sm text-neutral-600 dark:text-neutral-400">
        <p>
          <strong className="font-medium text-neutral-900 dark:text-neutral-100">
            NIK Anda tidak dikirim ke mana pun.
          </strong>{" "}
          Halaman ini tidak melakukan satu pun permintaan jaringan saat
          menghitung — silakan periksa sendiri lewat tab Network di peramban.
          Data wilayah {PROVINCE_COUNT} provinsi dan {REGENCY_COUNT}{" "}
          kabupaten/kota ikut terunduh bersama halaman.
        </p>
      </div>

      <p className="mt-8 text-sm">
        <Link href="/nik/panduan" className="underline underline-offset-4">
          Penjelasan lengkap struktur NIK →
        </Link>
      </p>

      <section className="mt-16 border-t border-neutral-200 dark:border-neutral-800 pt-8">
        <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-500">
          Segera hadir
        </h2>
        <ul className="mt-3 space-y-1 text-sm text-neutral-500">
          <li>Kode plat nomor kendaraan per wilayah</li>
          <li>Pemeriksa masa berlaku SIM, STNK, dan KIR</li>
        </ul>
      </section>
    </div>
  );
}
