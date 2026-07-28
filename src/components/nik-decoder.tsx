"use client";

import { useMemo, useState, useId } from "react";
import { decodeNik, plausibleYears, formatDob } from "@/lib/nik";

/**
 * PENTING — jangan tambahkan pemanggilan jaringan apa pun ke komponen ini.
 *
 * Seluruh perhitungan terjadi di browser. Tidak ada fetch, tidak ada beacon
 * analitik, tidak ada NIK di query string. Itu bukan detail teknis: itu satu-
 * satunya alasan alat ini boleh dipakai untuk data sepenting NIK, dan janji
 * yang tertulis di halaman. Kalau nanti perlu analitik, pakai yang setingkat
 * halaman dan tanpa cookie, serta jangan pernah kirim isi input.
 */

function Row({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-4 py-3 border-b border-neutral-200 dark:border-neutral-800 last:border-0">
      <dt className="text-sm text-neutral-500 dark:text-neutral-400">{label}</dt>
      <dd>
        <span className="font-medium">{value}</span>
        {hint && (
          <span className="block text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
            {hint}
          </span>
        )}
      </dd>
    </div>
  );
}

export function NikDecoder() {
  const [value, setValue] = useState("");
  const inputId = useId();
  const result = useMemo(() => decodeNik(value), [value]);

  const digits = value.replace(/\D/g, "");
  const showResult = digits.length === 16;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="block text-sm font-medium mb-2"
      >
        Nomor Induk Kependudukan
      </label>
      <input
        id={inputId}
        inputMode="numeric"
        autoComplete="off"
        spellCheck={false}
        placeholder="16 digit angka"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 font-mono text-lg tracking-wider tabular-nums outline-none focus:border-neutral-900 dark:focus:border-neutral-300"
      />
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
        {digits.length}/16 digit
      </p>

      {showResult && result.fatal && (
        <p className="mt-6 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40 px-4 py-3 text-sm">
          {result.fatal}
        </p>
      )}

      {showResult && !result.fatal && (
        <div className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Yang dikodekan nomor ini
          </h2>

          <dl className="mt-3">
            <Row
              label="Provinsi"
              value={result.provinceName ?? "Tidak dikenali"}
              hint={`Digit 1-2 · ${result.provinceCode}`}
            />
            <Row
              label="Kabupaten/Kota"
              value={result.regencyName ?? "Tidak dikenali"}
              hint={`Digit 3-4 · ${result.regencyCode}`}
            />
            <Row
              label="Kecamatan"
              value={`Kode ${result.districtCode}`}
              hint="Digit 5-6 · nama kecamatan tidak dapat ditentukan dari NIK saja"
            />
            <Row
              label="Tanggal lahir"
              value={formatDob(
                result.day!,
                result.month!,
                plausibleYears(result.yearTwoDigit!),
              )}
              hint={
                plausibleYears(result.yearTwoDigit!).length > 1
                  ? "Digit 7-12 · tahun hanya disimpan 2 digit, jadi ada dua kemungkinan"
                  : "Digit 7-12"
              }
            />
            <Row
              label="Jenis kelamin"
              value={result.isFemale ? "Perempuan" : "Laki-laki"}
              hint={
                result.isFemale
                  ? "Tanggal lahir ditambah 40 menandakan perempuan"
                  : "Tanggal lahir tidak ditambah 40 menandakan laki-laki"
              }
            />
            <Row
              label="Nomor urut"
              value={result.serial!}
              hint="Digit 13-16 · urutan penerbitan di kecamatan tersebut"
            />
          </dl>

          {result.issues.length > 0 && (
            <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40 px-4 py-3">
              <p className="text-sm font-medium">
                Ada bagian yang tidak wajar
              </p>
              <ul className="mt-2 space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                {result.issues.map((i) => (
                  <li key={i.field}>
                    <span className="font-medium">{i.field}:</span> {i.message}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
            Alat ini membaca struktur nomor. Struktur yang benar{" "}
            <strong className="font-medium text-neutral-700 dark:text-neutral-200">
              tidak berarti NIK itu terdaftar
            </strong>{" "}
            atau milik orang tertentu. Hanya Dukcapil yang dapat memastikannya.
          </p>
        </div>
      )}
    </div>
  );
}
