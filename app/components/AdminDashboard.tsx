"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  type Berita,
  ambilBerita,
  simpanBerita
} from "../lib/berita";

const formKosong = {
  judul: "",
  kategori: "Teknologi",
  tanggal: new Date().toLocaleDateString("id-ID"),
  gambar: "",
  deskripsi: "",
  isi: ""
};

export default function AdminDashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [isLogin, setIsLogin] = useState(false);
  const [data, setData] = useState<Berita[]>([]);
  const [form, setForm] = useState(formKosong);
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    const login = localStorage.getItem("kabarkita_login");

    if (login !== "true") {
      router.replace("/admin/login");
      return;
    }

    setIsLogin(true);
    setData(ambilBerita());
    setLoading(false);
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("kabarkita_login");
    router.replace("/admin/login");
  }

  if (loading || !isLogin) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Memeriksa status login...</p>
      </div>
    );
  }

  function resetForm() {
    setForm(formKosong);
    setEditId(null);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    let hasil: Berita[];

    if (editId !== null) {
      hasil = data.map((item) =>
        item.id === editId
          ? { ...item, ...form }
          : item
      );
    } else {
      const beritaBaru: Berita = {
        id: Date.now(),
        ...form,
        gambar: form.gambar ||
          "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800"
      };

      hasil = [beritaBaru, ...data];
    }

    simpanBerita(hasil);
    setData(hasil);
    resetForm();
  }

  function handleEdit(item: Berita) {
    setEditId(item.id);
    setForm({
      judul: item.judul,
      kategori: item.kategori,
      tanggal: item.tanggal,
      gambar: item.gambar,
      deskripsi: item.deskripsi,
      isi: item.isi
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleHapus(id: number) {
    if (!window.confirm("Yakin ingin menghapus berita ini?")) {
      return;
    }

    const hasil = data.filter((item) => item.id !== id);

    simpanBerita(hasil);
    setData(hasil);
  }

  const kategori = new Set(data.map((item) => item.kategori));

  return (
    <main className="min-h-screen bg-slate-100">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 bg-slate-950 p-6 text-white md:block">
        <h1 className="text-2xl font-black">
          Kabar<span className="text-cyan-400">Kita.</span>
        </h1>

        <p className="mt-2 text-xs text-slate-400">
          ADMIN DASHBOARD
        </p>

        <div className="mt-10 space-y-3">
          <div className="rounded-lg bg-cyan-600 p-3">
            Dashboard
          </div>

          <a href="#form" className="block rounded-lg p-3 hover:bg-slate-800">
            Tambah Berita
          </a>

          <a href="#daftar" className="block rounded-lg p-3 hover:bg-slate-800">
            Kelola Berita
          </a>

          <Link href="/" className="block rounded-lg p-3 hover:bg-slate-800">
            Lihat Website
          </Link>
        </div>

        <p className="absolute bottom-6 text-xs text-slate-500">
          © 2026 KabarKita
        </p>
      </aside>

      {/* Konten */}
      <section className="p-5 md:ml-64 md:p-10">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">
              Selamat datang, Admin
            </p>
            <h2 className="text-3xl font-black">
              Dashboard
            </h2>
          </div>

          <Link
            href="/"
            className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
          >
            Lihat Website →
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
          >
            Keluar
          </button>
        </header>

        {/* Statistik */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Berita</p>
            <h3 className="mt-3 text-3xl font-black text-slate-900">
              {data.length}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Kategori</p>
            <h3 className="mt-3 text-3xl font-black text-cyan-600">
              {kategori.size}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Status Website</p>
            <h3 className="mt-3 text-xl font-bold text-green-600">
              Aktif
            </h3>
          </div>

        </div>

        {/* Form Berita */}
        <div id="form" className="mb-8 rounded-xl bg-white p-6 shadow-sm">

          <h3 className="mb-6 text-xl font-bold">
            {editId !== null ? "Edit Berita" : "Tambah Berita Baru"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Judul Berita
              </label>
              <input
                required
                value={form.judul}
                onChange={(e) => setForm({...form, judul: e.target.value})}
                className="w-full rounded-lg border p-3"
                placeholder="Masukkan judul berita"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Kategori
                </label>
                <select
                  value={form.kategori}
                  onChange={(e) => setForm({...form, kategori: e.target.value})}
                  className="w-full rounded-lg border bg-white p-3"
                >
                  <option>Teknologi</option>
                  <option>Pendidikan</option>
                  <option>Lingkungan</option>
                  <option>Olahraga</option>
                  <option>Ekonomi</option>
                  <option>Politik</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Tanggal
                </label>
                <input
                  value={form.tanggal}
                  onChange={(e) => setForm({...form, tanggal: e.target.value})}
                  className="w-full rounded-lg border p-3"
                />
              </div>

            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                URL Gambar
              </label>
              <input
                value={form.gambar}
                onChange={(e) => setForm({...form, gambar: e.target.value})}
                className="w-full rounded-lg border p-3"
                placeholder="Masukkan link gambar"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Deskripsi Singkat
              </label>
              <textarea
                required
                value={form.deskripsi}
                onChange={(e) => setForm({...form, deskripsi: e.target.value})}
                className="w-full rounded-lg border p-3"
                rows={3}
                placeholder="Masukkan deskripsi berita"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Isi Berita
              </label>
              <textarea
                required
                value={form.isi}
                onChange={(e) => setForm({...form, isi: e.target.value})}
                className="w-full rounded-lg border p-3"
                rows={5}
                placeholder="Masukkan isi lengkap berita"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white hover:bg-cyan-700"
              >
                {editId !== null ? "Simpan Perubahan" : "Tambah Berita"}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg bg-slate-200 px-6 py-3 font-semibold"
                >
                  Batal
                </button>
              )}
            </div>

          </form>
        </div>

        {/* Daftar Berita */}
        <div id="daftar" className="rounded-xl bg-white p-6 shadow-sm">

          <h3 className="mb-5 text-xl font-bold">
            Daftar Berita
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">

              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4">Berita</th>
                  <th className="p-4">Kategori</th>
                  <th className="p-4">Tanggal</th>
                  <th className="p-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-4 font-semibold">
                      {item.judul}
                    </td>

                    <td className="p-4">
                      {item.kategori}
                    </td>

                    <td className="p-4">
                      {item.tanggal}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="rounded bg-blue-100 px-3 py-2 text-blue-700"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleHapus(item.id)}
                          className="rounded bg-red-100 px-3 py-2 text-red-700"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

            {data.length === 0 && (
              <p className="p-8 text-center text-slate-500">
                Belum ada berita.
              </p>
            )}
          </div>
        </div>

      </section>
    </main>
  );
}
