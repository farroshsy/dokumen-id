import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const sans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dokumen-id.vercel.app"),
  title: {
    default: "dokumen.id — alat bantu dokumen Indonesia",
    template: "%s — dokumen.id",
  },
  description:
    "Alat gratis untuk membaca struktur NIK, kode plat nomor, dan masa berlaku dokumen. Berjalan sepenuhnya di browser.",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${sans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 antialiased">
        <header className="border-b border-neutral-200 dark:border-neutral-800">
          <nav className="mx-auto max-w-2xl px-6 h-14 flex items-center justify-between">
            <Link href="/" className="font-medium tracking-tight">
              dokumen<span className="text-neutral-400">.id</span>
            </Link>
            <Link
              href="/nik/panduan"
              className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              panduan
            </Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-16">
          <div className="mx-auto max-w-2xl px-6 py-8 text-sm text-neutral-500">
            <p>
              Semua perhitungan berjalan di browser Anda. Tidak ada data yang
              dikirim ke server mana pun.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
