import type { Metadata } from "next";
import { Rajdhani, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const rajdhani = Rajdhani({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex Akademi | İleri Sürüş Akademisi",
  description:
    "Apex Akademi - Motosiklet ileri sürüş eğitimleri ve turları.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`scroll-smooth ${rajdhani.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-light text-dark font-body antialiased">
        {children}
      </body>
    </html>
  );
}
