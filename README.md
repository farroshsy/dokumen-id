# dokumen-id

Alat gratis untuk membaca struktur dokumen Indonesia. Berjalan sepenuhnya di
browser — tidak ada data yang dikirim ke server.

## Yang sudah ada

- **Pembaca NIK** (`/`) — menguraikan 16 digit NIK menjadi wilayah pendaftaran,
  tanggal lahir, jenis kelamin, dan nomor urut
- **Panduan struktur NIK** (`/nik/panduan`) — penjelasan tiap kelompok digit

## Yang direncanakan

- Kode plat nomor kendaraan per wilayah
- Pemeriksa masa berlaku SIM, STNK, KIR

## Menjalankan

```bash
npm install
npm run dev
```

## Aturan yang tidak boleh dilanggar

Alat-alat di sini menangani data pribadi. Karena itu:

1. **Tidak boleh ada permintaan jaringan** pada saat perhitungan. Tidak ada
   `fetch`, tidak ada beacon analitik, tidak ada NIK di query string.
2. **NIK tidak boleh disimpan, dicatat, atau dikirim** ke mana pun.
3. **Ini bukan verifikasi.** Struktur yang benar tidak berarti nomornya
   terdaftar. Setiap halaman harus menyatakan hal ini.

Janji privasi di halaman depan hanya bernilai selama ketiganya benar.

## Data wilayah

`src/data/regions.ts` berisi 38 provinsi dan 514 kabupaten/kota mengikuti daftar
Permendagri. Dihasilkan dari dataset acuan, jangan disunting manual.
