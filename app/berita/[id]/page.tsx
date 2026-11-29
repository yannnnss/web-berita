"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { type Berita, ambilBerita } from "../../../lib/berita";

export default function HalamanDetailBerita() {
  const params = useParams();
  const [berita, setBerita] = useState<Berita | null>(null);
  const [tidakDitemukan, setTidakDitemukan] = useState(false);
  const [pesanSalin, setPesanSalin] = useState("");

  useEffect(() => {
    const data = ambilBerita();
    const item = data.find((b) => b.id === Number(params.id));

    if (item) {
      setBerita(item);
    } else {
      setTidakDitemukan(true);
    }
  }, [params.id]);

  async function salinTautan() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setPesanSalin("Tautan berhasil disalin!");
    } catch {
      setPesanSalin("Gagal menyalin tautan.");
    }

    setTimeout(() => setPesanSalin(""), 3000);
  }

  async function bagikan() {
    if (!berita) {
      return;
    }

    // Pakai Web Share API kalau tersedia (misalnya di HP),
    // kalau tidak, salin saja tautannya.
    if (navigator.share) {
      try {
        await navigator.share({
          title: berita.judul,
          text: berita.deskripsi,
          url: window.location.href
        });
      } catch {
        // Pengguna membatalkan dialog bagikan, abaikan saja.
      }
    } else {
      salinTautan();
    }
  }

  if (tidakDitemukan) {
    return (
      <main className="min-h-screen bg-gray-100">
        <nav className="bg-slate-950 text-white p-5">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">
              Kabar<span className="text-cyan-400">Kita</span>
            </Link>
            <p className="text-sm">PORTAL BERITA TERKINI</p>
          </div>
        </nav>

        <section className="max-w-6xl mx-auto p-5">
          <div className="bg-white p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold">Berita tidak ditemukan.</h2>
            <p className="text-gray-500 mt-3">
              Berita yang kamu cari mungkin sudah dihapus.
            </p>
            <Link
              href="/"
              className="inline-block mt-5 text-cyan-700 font-bold"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (!berita) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500">Memuat berita...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <nav className="bg-slate-950 text-white p-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Kabar<span className="text-cyan-400">Kita</span>
          </Link>
          <p className="text-sm">PORTAL BERITA TERKINI</p>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto p-5">
        <div className="bg-white p-6 rounded-xl">
          <Link
            href="/"
            className="text-cyan-700 mb-5 font-semibold inline-block"
          >
            ← Kembali
          </Link>

          <img
            src={berita.gambar}
            alt={berita.judul}
            className="w-full h-80 object-cover rounded-xl"
          />

          <p className="text-cyan-700 mt-5 font-bold">
            {berita.kategori}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {berita.judul}
          </h2>

          <p className="text-gray-400 mt-2">
            {berita.tanggal}
          </p>

          <p className="mt-6 text-gray-700 leading-8">
            {berita.isi || berita.deskripsi}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t pt-6">
            <button
              onClick={bagikan}
              className="px-5 py-2 rounded-full bg-cyan-600 text-white font-semibold"
            >
              Bagikan
            </button>

            <button
              onClick={salinTautan}
              className="px-5 py-2 rounded-full bg-slate-900 text-white font-semibold"
            >
              Salin Tautan
            </button>

            {pesanSalin && (
              <span className="text-sm text-green-700 font-semibold">
                {pesanSalin}
              </span>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-gray-400 text-center p-6 mt-10">
        © 2026 KabarKita - Portal Berita
      </footer>

    </main>
  );
}
