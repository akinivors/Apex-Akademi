import InstagramIcon from "@/components/icons/InstagramIcon";
import type { Instructor } from "@/types";

export default function TeamCard({ member }: { member: Instructor }) {
  return (
    <div className="flex flex-col items-center text-center">
      <img
        src={member.imagePath}
        alt={member.name}
        className="aspect-square w-full rounded-xl object-cover grayscale transition-all duration-300 hover:grayscale-0"
      />

      <h3 className="mt-5 text-xl font-bold text-light">{member.name}</h3>
      <p className="mt-1 text-sm font-medium uppercase tracking-wide text-accent">
        {member.role}
      </p>

      <a
        href={member.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} Instagram`}
        className="mt-3 text-light/70 transition-colors hover:text-accent"
      >
        <InstagramIcon size={20} />
      </a>
    </div>
  );
}
