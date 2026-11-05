"use client";

import { useState } from "react";

const berita = [
  {
    id: 1,
    judul: "Perkembangan Teknologi AI di Indonesia",
    kategori: "Teknologi",
    tanggal: "5 November 2026",
    gambar: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    deskripsi: "AI sekarang sangat menyeramkan hiiiii takutnyaaaaa"
  },
  {
    id: 2,
    judul: "Pendidikan Digital Semakin Berkembang",
    kategori: "Pendidikan",
    tanggal: "4 November 2026",
    gambar: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
    deskripsi: "Pemanfaatan teknologi membantu proses pembelajaran menjadi lebih mudah dan efektif."
  },
  {
    id: 3,
    judul: "Menjaga Lingkungan Menjadi Tanggung Jawab Bersama",
    kategori: "Lingkungan",
    tanggal: "3 November 2026",
    gambar: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    deskripsi: "Masyarakat diajak untuk menjaga lingkungan melalui kegiatan sederhana."
  },
  {
    id: 4,
    judul: "Olahraga untuk Menjaga Kesehatan Tubuh",
    kategori: "Olahraga",
    tanggal: "2 November 2026",
    gambar: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800",
    deskripsi: "Olahraga secara rutin dapat membantu menjaga kebugaran tubuh."
  }
];

export default function NewsPortal() {
  const [kategori, setKategori] = useState("Semua");
  const [cari, setCari] = useState("");
  const [pilihan, setPilihan] = useState<number | null>(null);

  const hasil = berita.filter((item) => {
    const cocokKategori =
      kategori === "Semua" || item.kategori === kategori;

    const cocokCari = item.judul
      .toLowerCase()
      .includes(cari.toLowerCase());

    return cocokKategori && cocokCari;
  });

  const detail = berita.find((item) => item.id === pilihan);

  return (
    <main className="min-h-screen bg-gray-100">

      <nav className="bg-slate-950 text-white p-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Kabar<span className="text-cyan-400">Kita</span>
          </h1>
          <p className="text-sm">PORTAL BERITA TERKINI</p>
        </div>
      </nav>

      <section className="bg-slate-800 text-white py-16 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Informasi Terbaru Hari Ini
          </h2>
          <p className="text-gray-300">
            Temukan berita terbaru dari berbagai kategori.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto p-5">

        {detail ? (
          <div className="bg-white p-6 rounded-xl">
            <button
              onClick={() => setPilihan(null)}
              className="text-cyan-700 mb-5 font-semibold"
            >
              ← Kembali
            </button>

            <img
              src={detail.gambar}
              alt={detail.judul}
              className="w-full h-80 object-cover rounded-xl"
            />

            <p className="text-cyan-700 mt-5 font-bold">
              {detail.kategori}
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {detail.judul}
            </h2>

            <p className="text-gray-400 mt-2">
              {detail.tanggal}
            </p>

            <p className="mt-6 text-gray-700 leading-8">
              {detail.deskripsi}
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-5">
              Berita Terbaru
            </h2>

            <input
              type="text"
              placeholder="Cari berita..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              className="w-full p-3 border rounded-lg mb-5 bg-white"
            />

            <div className="flex flex-wrap gap-3 mb-7">
              {["Semua", "Teknologi", "Pendidikan", "Lingkungan", "Olahraga"].map((item) => (
                <button
                  key={item}
                  onClick={() => setKategori(item)}
                  className={`px-5 py-2 rounded-full ${
                    kategori === item
                      ? "bg-slate-900 text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hasil.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg"
                >
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <p className="text-cyan-700 text-sm font-bold">
                      {item.kategori}
                    </p>

                    <h3 className="text-xl font-bold mt-2">
                      {item.judul}
                    </h3>

                    <p className="text-gray-500 text-sm mt-3">
                      {item.deskripsi}
                    </p>

                    <button
                      onClick={() => setPilihan(item.id)}
                      className="mt-5 text-cyan-700 font-bold"
                    >
                      Baca Selengkapnya →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {hasil.length === 0 && (
              <p className="text-center text-gray-500 py-10">
                Berita tidak ditemukan.
              </p>
            )}
          </>
        )}
      </section>

      <footer className="bg-slate-950 text-gray-400 text-center p-6 mt-10">
        © 2026 KabarKita - Portal Berita
      </footer>

    </main>
  );
}
