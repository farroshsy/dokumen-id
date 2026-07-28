import { provinces, regencies } from "@/data/regions";

/**
 * Struktur NIK: PP KK SS DDMMYY NNNN
 *
 *   1-2   kode provinsi
 *   3-4   kode kabupaten/kota
 *   5-6   kode kecamatan
 *   7-8   tanggal lahir (ditambah 40 untuk perempuan)
 *   9-10  bulan lahir
 *   11-12 dua digit terakhir tahun lahir
 *   13-16 nomor urut penerbitan
 *
 * Semua perhitungan di bawah berjalan di browser. Tidak ada NIK yang dikirim
 * ke mana pun — lihat komentar di komponen dekoder.
 */

export type NikIssue = {
  field: string;
  message: string;
};

export type NikResult = {
  ok: boolean;
  /** Alasan kegagalan bentuk dasar (panjang/karakter). */
  fatal?: string;
  digits?: string;
  provinceCode?: string;
  provinceName?: string;
  regencyCode?: string;
  regencyName?: string;
  districtCode?: string;
  day?: number;
  month?: number;
  yearTwoDigit?: number;
  isFemale?: boolean;
  serial?: string;
  /** Hal yang tidak wajar tapi tidak membuat NIK mustahil. */
  issues: NikIssue[];
};

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function monthName(m: number): string | undefined {
  return MONTHS[m - 1];
}

export function decodeNik(input: string): NikResult {
  const digits = (input || "").replace(/\D/g, "");
  const issues: NikIssue[] = [];

  if (digits.length === 0) {
    return { ok: false, fatal: "Masukkan NIK 16 digit.", issues };
  }
  if (digits.length !== 16) {
    return {
      ok: false,
      fatal: `NIK harus 16 digit. Yang dimasukkan ${digits.length} digit.`,
      issues,
    };
  }

  const provinceCode = digits.slice(0, 2);
  const regencyCode = digits.slice(0, 4);
  const districtCode = digits.slice(4, 6);
  const rawDay = Number(digits.slice(6, 8));
  const month = Number(digits.slice(8, 10));
  const yearTwoDigit = Number(digits.slice(10, 12));
  const serial = digits.slice(12, 16);

  const isFemale = rawDay > 40;
  const day = isFemale ? rawDay - 40 : rawDay;

  const provinceName = provinces[provinceCode];
  const regencyName = regencies[regencyCode];

  if (!provinceName) {
    issues.push({
      field: "Provinsi",
      message: `Kode ${provinceCode} tidak ada dalam daftar provinsi.`,
    });
  }
  if (provinceName && !regencyName) {
    issues.push({
      field: "Kabupaten/Kota",
      message: `Kode ${regencyCode} tidak ditemukan di provinsi tersebut.`,
    });
  }
  if (day < 1 || day > 31) {
    issues.push({
      field: "Tanggal lahir",
      message: `Digit 7-8 menghasilkan tanggal ${day}, di luar rentang 1-31.`,
    });
  }
  if (month < 1 || month > 12) {
    issues.push({
      field: "Bulan lahir",
      message: `Digit 9-10 menghasilkan bulan ${month}, di luar rentang 1-12.`,
    });
  }
  if (serial === "0000") {
    issues.push({
      field: "Nomor urut",
      message: "Nomor urut 0000 tidak dipakai pada penerbitan normal.",
    });
  }

  return {
    ok: issues.length === 0,
    digits,
    provinceCode,
    provinceName,
    regencyCode,
    regencyName,
    districtCode,
    day,
    month,
    yearTwoDigit,
    isFemale,
    serial,
    issues,
  };
}

/**
 * Tahun lahir hanya disimpan dua digit, jadi 85 bisa berarti 1985 atau 2085.
 * Kembalikan kedua kemungkinan yang masuk akal, jangan menebak satu.
 */
export function plausibleYears(yy: number, now = new Date()): number[] {
  const century = Math.floor(now.getFullYear() / 100) * 100;
  const years = [century + yy, century - 100 + yy];
  return years.filter((y) => y <= now.getFullYear() && y > now.getFullYear() - 120);
}

export function formatDob(
  day: number,
  month: number,
  years: number[],
): string {
  const m = monthName(month) ?? `bulan ${month}`;
  if (years.length === 0) return `${day} ${m}`;
  if (years.length === 1) return `${day} ${m} ${years[0]}`;
  return `${day} ${m} ${years.join(" atau ")}`;
}
