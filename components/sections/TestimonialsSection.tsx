import { Star } from "lucide-react";

import MotoWatermark from "@/components/ui/MotoWatermark";
import { testimonialsData } from "@/data/testimonialsData";

export default function TestimonialsSection() {
  if (testimonialsData.length === 0) {
    return null;
  }

  return (
    <section className="bg-light py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-dark sm:text-4xl">
          Sürücülerimiz Ne Diyor?
        </h2>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-dark/60">
          <Star size={16} className="fill-accent text-accent" />
          5.0 · Google&apos;da 12 değerlendirme
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.name}
              className="relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl"
            >
              <MotoWatermark className="pointer-events-none absolute -bottom-3 -right-3 w-24" />

              <div className="relative flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="relative mt-3 flex-1 text-sm text-dark/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="relative mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                <p className="font-bold text-dark">{testimonial.name}</p>
                <span className="text-xs font-semibold text-dark/40">
                  Google
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
