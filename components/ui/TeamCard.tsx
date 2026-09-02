import Image from "next/image";

import InstagramIcon from "@/components/icons/InstagramIcon";
import type { Instructor } from "@/types";

export default function TeamCard({ member }: { member: Instructor }) {
  return (
    <div className="group flex flex-col items-center text-center">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl">
        <Image
          src={member.imagePath}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>

      <h3 className="mt-5 text-xl font-bold text-light transition-colors duration-300 group-hover:text-accent">
        {member.name}
      </h3>
      <p className="mt-1 text-sm font-medium uppercase tracking-wide text-accent transition-opacity duration-300 group-hover:opacity-80">
        {member.role}
      </p>

      {member.specialization && (
        <span className="mt-3 rounded-full border border-light/15 bg-light/5 px-3 py-1 text-xs text-light/70">
          {member.specialization}
        </span>
      )}

      <a
        href={member.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} Instagram`}
        className="mt-3 text-light/70 transition-all duration-300 hover:scale-110 hover:text-accent"
      >
        <InstagramIcon size={20} />
      </a>
    </div>
  );
}
