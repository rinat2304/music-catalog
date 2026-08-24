import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Music Catalog",
  description: "Music albums catalog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <header className="header">
          <nav>
            <Link href="/artists">Исполнители</Link>
            <Link href="/albums">Альбомы</Link>
            <Link href="/songs">Песни</Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
