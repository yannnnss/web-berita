
export type Berita = {
  id: number;
  judul: string;
  kategori: string;
  tanggal: string;
  gambar: string;
  deskripsi: string;
  isi: string;
};

export const beritaAwal: Berita[] = [
  {
    id: 1,
    judul: "Perkembangan Teknologi AI di Indonesia",
    kategori: "Teknologi",
    tanggal: "5 November 2026",
    gambar: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    deskripsi: "Teknologi kecerdasan buatan semakin berkembang.",
    isi: "Teknologi AI mulai banyak digunakan dalam berbagai bidang kehidupan."
  },
  {
    id: 2,
    judul: "Pendidikan Digital Semakin Berkembang",
    kategori: "Pendidikan",
    tanggal: "4 November 2026",
    gambar: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
    deskripsi: "Pemanfaatan teknologi membantu proses pembelajaran.",
    isi: "Pendidikan digital memberikan kemudahan dalam mendapatkan informasi dan materi pembelajaran."
  },
  {
    id: 3,
    judul: "Menjaga Lingkungan Menjadi Tanggung Jawab Bersama",
    kategori: "Lingkungan",
    tanggal: "3 November 2026",
    gambar: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    deskripsi: "Masyarakat diajak menjaga lingkungan.",
    isi: "Menjaga lingkungan dapat dimulai dari kebiasaan sederhana seperti membuang sampah pada tempatnya."
  },
  {
    id: 4,
    judul: "Olahraga untuk Menjaga Kesehatan Tubuh",
    kategori: "Olahraga",
    tanggal: "2 November 2026",
    gambar: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800",
    deskripsi: "Olahraga rutin membantu menjaga kebugaran.",
    isi: "Aktivitas olahraga secara rutin dapat membantu menjaga kebugaran tubuh."
  }
];

const KEY = "kabarkita_berita";

export function ambilBerita(): Berita[] {
  const data = localStorage.getItem(KEY);

  if (!data) {
    localStorage.setItem(KEY, JSON.stringify(beritaAwal));
    return beritaAwal;
  }

  try {
    return JSON.parse(data) as Berita[];
  } catch {
    return beritaAwal;
  }
}

export function simpanBerita(data: Berita[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("berita-updated"));
}
