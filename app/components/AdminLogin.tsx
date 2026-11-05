
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Akun demo
    if (username === "admin" && password === "kabarkita123") {
      localStorage.setItem("kabarkita_login", "true");
      router.push("/admin");
    } else {
      setError("Username atau password salah!");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black text-slate-900">
            Kabar<span className="text-cyan-600">Kita.</span>
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Admin Portal Berita
          </p>
        </div>

        <h2 className="mb-2 text-2xl font-bold">
          Selamat Datang!
        </h2>

        <p className="mb-6 text-sm text-gray-500">
          Silakan login untuk mengakses dashboard.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Username
            </label>

            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Password
            </label>

            <div className="flex overflow-hidden rounded-lg border">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full p-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-4 text-sm text-cyan-700"
              >
                {showPassword ? "Sembunyikan" : "Lihat"}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-cyan-600 p-3 font-bold text-white hover:bg-cyan-700"
          >
            Login Admin
          </button>

        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
          © 2026 KabarKita
        </p>

      </div>
    </main>
  );
}
