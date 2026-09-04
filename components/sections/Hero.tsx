import Image from "next/image";

import GridOverlay from "@/components/ui/GridOverlay";
import SpeedLines from "@/components/ui/SpeedLines";

const HERO_STATS = ["25+ Yıl Tecrübe", "MEB / TMF Onaylı", "5.0 ★ Google Puanı"];

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <Image
        src="/images/hero-kapak.jpg"
        alt="Apex Akademi ile motosiklet sürüşü"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <GridOverlay />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-black/50"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent sm:text-base">
          İzmir&apos;in Motosiklet İleri ve Güvenli Sürüş Akademisi
        </p>

        <div className="relative">
          <SpeedLines className="pointer-events-none absolute -left-16 top-1/2 hidden h-16 w-32 -translate-y-1/2 text-accent lg:block" />
          <SpeedLines className="pointer-events-none absolute -right-16 top-1/2 hidden h-16 w-32 -translate-y-1/2 -scale-x-100 text-light/60 lg:block" />

          <h1 className="text-4xl font-extrabold leading-tight text-light sm:text-5xl lg:text-6xl">
            Trafikte fark yaratan şey cesaret değil, doğru tekniktir.
          </h1>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-light/90">
          25 yıllık tecrübeyle; sadece motosiklet sürmeyi değil, yolu okumayı
          ve güvenle hayatta kalmayı öğrenin.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#egitimler"
            className="w-full rounded-md bg-accent px-8 py-3.5 text-center font-semibold text-light transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-red-700 hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] sm:w-auto"
          >
            Eğitimleri İncele
          </a>
          <a
            href="#iletisim"
            className="w-full rounded-md border-2 border-light px-8 py-3.5 text-center font-semibold text-light transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-light hover:text-dark sm:w-auto"
          >
            Bize Ulaşın
          </a>
        </div>

        <div className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center divide-x divide-light/20 rounded-full border border-light/10 bg-white/5 px-6 py-3 text-xs font-medium uppercase tracking-wide text-light/80 backdrop-blur-sm sm:text-sm">
          {HERO_STATS.map((stat) => (
            <span key={stat} className="px-4 first:pl-0 last:pr-0">
              {stat}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
