const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2400&auto=format&fit=crop";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[80vh] items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
    >
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent sm:text-base">
          İzmir&apos;in Motosiklet İleri ve Güvenli Sürüş Akademisi
        </p>

        <h1 className="text-4xl font-extrabold leading-tight text-light sm:text-5xl lg:text-6xl">
          Trafikte fark yaratan şey cesaret değil, doğru tekniktir.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-light/90">
          25 yıllık tecrübeyle; sadece motosiklet sürmeyi değil, yolu okumayı
          ve güvenle hayatta kalmayı öğrenin.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#egitimler"
            className="w-full rounded-md bg-accent px-8 py-3.5 text-center font-semibold text-light transition-colors hover:bg-red-700 sm:w-auto"
          >
            Eğitimleri İncele
          </a>
          <a
            href="#iletisim"
            className="w-full rounded-md border-2 border-light px-8 py-3.5 text-center font-semibold text-light transition-colors hover:bg-light hover:text-dark sm:w-auto"
          >
            Bize Ulaşın
          </a>
        </div>
      </div>
    </section>
  );
}
