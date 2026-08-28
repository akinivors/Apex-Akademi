import ServiceCard from "@/components/ui/ServiceCard";
import { courses } from "@/data/mockData";

export default function ServicesSection() {
  const egitimler = courses.filter((course) => course.type === "egitim");
  const turlar = courses.filter((course) => course.type === "tur");

  return (
    <section className="bg-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="egitimler">
          <h2 className="text-center text-3xl font-extrabold text-dark sm:text-4xl">
            Eğitim Programlarımız
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {egitimler.map((course) => (
              <ServiceCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        <div id="turlar" className="mt-24">
          <h2 className="text-center text-3xl font-extrabold text-dark sm:text-4xl">
            Yaklaşan Turlarımız
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {turlar.map((course) => (
              <ServiceCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
