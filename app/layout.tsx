import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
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
    <html lang="tr" className={`scroll-smooth ${montserrat.variable} ${inter.variable}`}>
      <body className="bg-light text-dark font-body antialiased">
        {children}
      </body>
    </html>
  );
}
