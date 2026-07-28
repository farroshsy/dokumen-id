import type { Metadata } from "next";
import Link from "next/link";
import { PROVINCE_COUNT, REGENCY_COUNT } from "@/data/regions";

export const metadata: Metadata = {
  title: "Arti 16 angka pada NIK",
  description:
    "Penjelasan struktur NIK: kode provinsi, kabupaten, kecamatan, tanggal lahir, penanda jenis kelamin, dan nomor urut.",
};

function Seg({ d, label }: { d: string; label: string }) {
  return (
    <span className="inline-flex flex-col items-center">
      <span className="font-mono text-lg tracking-widest tabular-nums">{d}</span>
      <span className="text-[10px] uppercase tracking-wider text-neutral-500 mt-1">
        {label}
      </span>
    </span>
  );
}

export default function Panduan() {
  return (
    <article className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">
        Arti 16 angka pada NIK
      </h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        NIK bukan nomor acak. Dua belas angka pertamanya adalah keterangan yang
        dapat dibaca, dan empat sisanya nomor urut.
      </p>

      <div className="mt-8 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-wrap gap-x-4 gap-y-4 justify-center">
        <Seg d="35" label="provinsi" />
        <Seg d="78" label="kab/kota" />
        <Seg d="12" label="kecamatan" />
        <Seg d="17" label="tanggal" />
        <Seg d="08" label="bulan" />
        <Seg d="95" label="tahun" />
        <Seg d="0001" label="urut" />
      </div>

      <h2 className="mt-12 text-lg font-medium">Digit 1-6: tempat pendaftaran</h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        Dua angka pertama adalah kode provinsi, dua berikutnya kabupaten atau
        kota, dua berikutnya kecamatan. Kodenya mengikuti daftar wilayah
        Permendagri: {PROVINCE_COUNT} provinsi dan {REGENCY_COUNT} kabupaten/kota.
      </p>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        Yang sering disalahpahami: ini tempat NIK <em>didaftarkan</em>, bukan
        tempat lahir dan bukan alamat sekarang. Orang yang pindah domisili tetap
        membawa NIK lamanya.
      </p>

      <h2 className="mt-10 text-lg font-medium">Digit 7-12: tanggal lahir</h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        Berformat DDMMYY. Ada satu aturan tambahan:{" "}
        <strong className="font-medium text-neutral-900 dark:text-neutral-100">
          untuk perempuan, tanggalnya ditambah 40
        </strong>
        . Jadi tanggal 57 berarti perempuan yang lahir tanggal 17. Karena tidak
        ada tanggal di atas 31, penambahan ini tidak menimbulkan kerancuan.
      </p>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        Tahun hanya disimpan dua angka. Angka 95 bisa berarti 1995 atau 2095,
        dan NIK sendiri tidak menyimpan keterangan untuk membedakannya. Alat di
        halaman depan menampilkan kedua kemungkinan alih-alih menebak satu.
      </p>

      <h2 className="mt-10 text-lg font-medium">Digit 13-16: nomor urut</h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        Urutan penerbitan untuk kombinasi kecamatan dan tanggal lahir tersebut,
        dimulai dari 0001.
      </p>

      <h2 className="mt-10 text-lg font-medium">
        Yang tidak bisa dilakukan alat semacam ini
      </h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        Membaca struktur bukan verifikasi. Nomor yang strukturnya benar sekalipun
        belum tentu terdaftar, dan tidak ada cara memastikan pemiliknya dari
        angka saja. Pemeriksaan sebenarnya hanya bisa dilakukan lewat basis data
        Dukcapil.
      </p>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        Nama kecamatan juga tidak bisa ditentukan dari NIK saja: kode kecamatan
        hanya unik di dalam satu kabupaten, dan pemetaannya tidak dipublikasikan
        selengkap kode provinsi dan kabupaten.
      </p>

      <p className="mt-10 text-sm">
        <Link href="/" className="underline underline-offset-4">
          ← Kembali ke alat pembaca NIK
        </Link>
      </p>
    </article>
  );
}
