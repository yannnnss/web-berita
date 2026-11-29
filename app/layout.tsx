import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KabarKita - Portal Berita",
  description: "Website berita sederhana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {/* Terapkan tema tersimpan sebelum halaman digambar, supaya tidak berkedip. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("kabarkita_tema");if(t==="gelap"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}}catch(e){}})();`
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
