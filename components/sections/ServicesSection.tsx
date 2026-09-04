"use client";

import { useEffect, useState } from "react";

import SectionKicker from "@/components/ui/SectionKicker";
import ServiceCard from "@/components/ui/ServiceCard";
import WindingRoadDivider from "@/components/ui/WindingRoadDivider";
import { courses } from "@/data/mockData";
import type { CourseType } from "@/types";

const FILTERS: { key: CourseType | "all"; label: string }[] = [
  { key: "all", label: "Tüm Programlar" },
  { key: "egitim", label: "Eğitimler" },
  { key: "tur", label: "Geziler & Turlar" },
];

export default function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<CourseType | "all">("all");

  useEffect(() => {
    const syncFilterFromHash = () => {
      if (window.location.hash === "#turlar") setActiveFilter("tur");
      else if (window.location.hash === "#egitimler") setActiveFilter("egitim");
    };

    syncFilterFromHash();
    window.addEventListener("hashchange", syncFilterFromHash);
    return () => window.removeEventListener("hashchange", syncFilterFromHash);
  }, []);

  const filteredCourses =
    activeFilter === "all"
      ? courses
      : courses.filter((course) => course.type === activeFilter);

  return (
    <section id="egitimler" className="relative scroll-mt-24 overflow-hidden bg-light py-24">
      <WindingRoadDivider className="pointer-events-none absolute inset-x-0 top-0 h-80 w-full text-primary/[0.07] sm:h-96" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span id="turlar" className="block scroll-mt-24" aria-hidden="true" />

        <div className="text-center">
          <SectionKicker label="Programlarımız" />
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">
            Eğitim ve Tur Programlarımız
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-dark/60">
            İhtiyacınıza en uygun programı seçin, WhatsApp&apos;tan anında
            bilgi alın.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter.key
                  ? "border-accent bg-accent text-light shadow-md shadow-accent/30"
                  : "border-gray-300 bg-white text-dark/70 hover:border-accent/60 hover:text-accent"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {(activeFilter === "all" || activeFilter === "tur") && (
          <p className="mt-6 text-center text-xs text-dark/50">
            Tur tarihleri dönemsel olarak planlanır — güncel tarihler ve
            kontenjan durumu için bize ulaşın.
          </p>
        )}

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {filteredCourses.map((course) => (
            <ServiceCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
