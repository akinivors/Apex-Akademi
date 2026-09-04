import Image from "next/image";
import { Star } from "lucide-react";

import SpeedLines from "@/components/ui/SpeedLines";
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
              className="relative flex flex-col rounded-xl border-y border-r border-l-4 border-gray-200 border-l-accent bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute -right-2 -top-2 flex h-11 w-11 -rotate-12 items-center justify-center rounded-full border-2 border-accent bg-white shadow-md sm:-right-3 sm:-top-3 sm:h-14 sm:w-14">
                <Image
                  src="/brand/apex-icon-transparent.png"
                  alt=""
                  aria-hidden="true"
                  width={814}
                  height={440}
                  className="h-5 w-5 object-contain sm:h-7 sm:w-7"
                />
              </div>

              <div className="flex items-center justify-between pr-8">
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-accent text-accent" />
                  ))}
                </div>
                <SpeedLines className="h-4 w-10 text-accent/50" />
              </div>

              <p className="mt-3 flex-1 text-sm text-dark/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="bg-tread-divider mt-4 h-1.5 w-full" aria-hidden="true" />

              <div className="mt-4 flex items-center justify-between">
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
