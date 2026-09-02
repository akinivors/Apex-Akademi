import Image from "next/image";

import GridOverlay from "@/components/ui/GridOverlay";
import SectionKicker from "@/components/ui/SectionKicker";
import TeamCard from "@/components/ui/TeamCard";
import { teamData } from "@/data/teamData";

export default function TeamSection() {
  return (
    <section id="kadromuz" className="relative overflow-hidden bg-dark py-24 text-light">
      <GridOverlay />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionKicker label="Ekibimiz" theme="dark" />
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Uzman Kadromuz
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-light/70">
            Deneyim, disiplin ve motosiklet tutkusuyla harmanlanmış profesyonel
            eğitmenlerimiz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {teamData.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-2xl border border-light/10 shadow-xl">
          <Image
            src="/images/ekip-grup.jpg"
            alt="Apex Akademi ekibi"
            width={1412}
            height={1466}
            sizes="(max-width: 768px) 100vw, 768px"
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
