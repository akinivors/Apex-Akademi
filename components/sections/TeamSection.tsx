import TeamCard from "@/components/ui/TeamCard";
import { teamData } from "@/data/teamData";

export default function TeamSection() {
  return (
    <section id="kadromuz" className="bg-dark py-20 text-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
          Uzman Kadromuz
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-light/70">
          Deneyim, disiplin ve motosiklet tutkusuyla harmanlanmış profesyonel
          eğitmenlerimiz.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {teamData.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
