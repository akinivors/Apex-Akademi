"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import SectionKicker from "@/components/ui/SectionKicker";
import WindingRoadDivider from "@/components/ui/WindingRoadDivider";
import { faqData } from "@/data/faqData";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-light py-24">
      <WindingRoadDivider className="pointer-events-none absolute inset-x-0 bottom-0 h-72 w-full text-primary/[0.07]" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionKicker label="Merak Edilenler" />
          <h2 className="mt-4 text-3xl font-extrabold text-dark sm:text-4xl">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-colors duration-300 hover:border-accent/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-dark">{item.question}</span>
                  <ChevronDown
                    className={`shrink-0 text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    size={20}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-dark/70">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
