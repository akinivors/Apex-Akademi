import { Quote } from "lucide-react";

import SectionKicker from "@/components/ui/SectionKicker";
import { testimonialsData } from "@/data/testimonialsData";

export default function TestimonialsSection() {
  if (testimonialsData.length === 0) {
    return null;
  }

  return (
    <section className="bg-light py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionKicker label="Yorumlar" />
          <h2 className="mt-4 text-3xl font-extrabold text-dark sm:text-4xl">
            Sürücülerimiz Ne Diyor?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Quote className="text-accent/40" size={28} />
              <p className="mt-3 flex-1 text-sm text-dark/80">
                {testimonial.quote}
              </p>
              <div className="mt-4 border-t border-gray-100 pt-4">
                <p className="font-bold text-dark">{testimonial.name}</p>
                <p className="text-xs uppercase tracking-wide text-accent">
                  {testimonial.course}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
