import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import GridOverlay from "@/components/ui/GridOverlay";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı | Apex Akademi",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-dark px-4 text-center text-light">
      <GridOverlay />

      <div className="relative">
        <Image
          src="/brand/apex-logo-white.png"
          alt="Apex Akademi"
          width={904}
          height={482}
          className="mx-auto h-10 w-auto"
        />

        <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-accent">
          Hata 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
          Bu Rota Haritada Yok
        </h1>
        <p className="mx-auto mt-4 max-w-md text-light/70">
          Aradığınız sayfa kaldırılmış ya da hiç var olmamış olabilir. Doğru
          rotaya dönelim.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-accent px-8 py-3.5 font-semibold text-light transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-red-700 hover:shadow-lg hover:shadow-accent/30"
        >
          Anasayfaya Dön
        </Link>
      </div>
    </div>
  );
}
