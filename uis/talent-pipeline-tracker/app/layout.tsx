import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talent Pipeline · TrackFlow",
  description: "Herramienta interna de People & Talent de TrackFlow para gestionar candidaturas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="font-semibold">
              TrackFlow <span className="font-normal text-slate-500">· People & Talent</span>
            </Link>
            <div className="flex gap-4 text-sm">
              <Link href="/" className="hover:underline">Candidaturas</Link>
              <Link href="/candidates/new" className="rounded-md bg-blue-600 px-3 py-1 text-white">
                + Nueva candidatura
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
