import MotoWatermark from "@/components/ui/MotoWatermark";

export default function PhilosophySection() {
  return (
    <section
      className="relative flex items-center overflow-hidden bg-primary bg-cover bg-center py-24 text-light"
      style={{ backgroundImage: "url(/images/topluluk-brifing.jpg)" }}
    >
      <div className="absolute inset-0 bg-primary/85" aria-hidden="true" />
      <MotoWatermark className="absolute left-1/2 top-1/2 hidden w-[36rem] -translate-x-1/2 -translate-y-1/2 md:block" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="text-6xl font-black leading-none text-accent/40" aria-hidden="true">
          &ldquo;
        </span>
        <p className="mt-2 text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
          Güvenli sürüş, kilometreyle değil; doğru bilgi, doğru teknik ve doğru
          alışkanlıklarla gelişir.
        </p>
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-light/60">
          Apex Akademi Felsefesi
        </p>
      </div>
    </section>
  );
}
