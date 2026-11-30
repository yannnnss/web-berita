# KabarKita — Portal Berita

Portal berita sederhana berbahasa Indonesia, dibangun dengan Next.js (App Router). Pengunjung bisa membaca daftar berita dan halaman detail tiap berita, sedangkan admin bisa menambah, mengubah, dan menghapus berita lewat dashboard admin.

## Fitur

- **Portal berita** — daftar berita dengan gambar, kategori, tanggal, dan deskripsi singkat.
- **Halaman detail berita** — tiap berita punya halaman sendiri di `/berita/[id]`.
- **Admin dashboard** — tambah, edit, dan hapus berita dari `/admin` (ada halaman login admin di `/admin/login`).
- **Data tersimpan di localStorage** — berita disimpan di browser (key `kabarkita_berita`) dan otomatis tersinkron antara portal dan admin, jadi perubahan dari admin langsung terlihat di portal tanpa backend.

## Teknologi

- [Next.js](https://nextjs.org) 16 (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Halaman admin ada di [http://localhost:3000/admin](http://localhost:3000/admin).

Perintah lain:

```bash
npm run build   # build untuk production
npm start       # jalankan hasil build
npm run lint    # cek lint
```

## Struktur Folder

```
app/
  page.tsx               # halaman utama (portal berita)
  layout.tsx             # layout utama
  globals.css            # style global (Tailwind)
  components/
    NewsPortal.tsx       # daftar berita di portal
    AdminDashboard.tsx   # dashboard admin (CRUD berita)
    AdminLogin.tsx       # form login admin
  lib/
    berita.tsx           # tipe Berita, data awal, dan fungsi baca/simpan localStorage
  berita/[id]/page.tsx   # halaman detail berita
  admin/page.tsx         # halaman admin
  admin/login/page.tsx   # halaman login admin
```
