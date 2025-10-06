import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Catálogo Cósmico",
  description: "Catálogo de objetos celestes com Next.js e Prisma",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="starfield" />
        <header className="border-b border-white/10 bg-black/20 backdrop-blur sticky top-0 z-10">
          <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
            <a href="/" className="font-semibold tracking-wide">
              <span className="opacity-80">☄️</span> Catálogo Cósmico
            </a>
            <div className="flex items-center gap-4 text-sm">
              <a href="/objects" className="hover:underline">Objetos</a>
              <a href="/about" className="hover:underline">Sobre</a>
            </div>
          </nav>
        </header>
        <main className="min-h-[calc(100dvh-120px)]">{children}</main>
        <footer className="border-t border-white/10 bg-black/20 backdrop-blur">
          <div className="max-w-5xl mx-auto p-4 text-sm opacity-80" />
        </footer>
      </body>
    </html>
  );
}
