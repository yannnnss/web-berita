"use client";

import { useEffect, useState } from "react";

const KEY = "kabarkita_tema";

export default function ThemeToggle() {
  const [gelap, setGelap] = useState(false);

  useEffect(() => {
    const tersimpan = localStorage.getItem(KEY);
    const pakaiGelap = tersimpan
      ? tersimpan === "gelap"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;

    setGelap(pakaiGelap);
    document.documentElement.classList.toggle("dark", pakaiGelap);
  }, []);

  function toggleTema() {
    const berikutnya = !gelap;
    setGelap(berikutnya);
    document.documentElement.classList.toggle("dark", berikutnya);
    localStorage.setItem(KEY, berikutnya ? "gelap" : "terang");
  }

  return (
    <button
      type="button"
      onClick={toggleTema}
      aria-label={gelap ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
      className="flex items-center gap-2 rounded-full border border-slate-600 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
    >
      {gelap ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          Terang
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
          Gelap
        </>
      )}
    </button>
  );
}
