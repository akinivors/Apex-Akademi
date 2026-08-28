import { CheckCircle2 } from "lucide-react";

import type { Course } from "@/types";
import { buildWhatsAppLink } from "@/utils/whatsapp";

const WHATSAPP_PHONE = "905402303035";

export default function ServiceCard({ course }: { course: Course }) {
  const whatsappHref = buildWhatsAppLink({
    phone: WHATSAPP_PHONE,
    text: `Merhaba, ${course.title} hakkında bilgi almak istiyorum.`,
  });

  return (
    <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
      <img
        src={course.imagePath}
        alt={course.title}
        className="h-48 w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-dark">{course.title}</h3>
        <p className="mt-2 text-sm text-dark/70">{course.description}</p>

        <ul className="mt-4 flex flex-1 flex-col gap-2">
          {course.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-dark/80">
              <CheckCircle2 className="shrink-0 text-accent" size={16} />
              {feature}
            </li>
          ))}
        </ul>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block w-full rounded-md bg-accent px-4 py-3 text-center font-semibold text-light transition-colors hover:bg-red-700"
        >
          WhatsApp&apos;tan Bilgi Al
        </a>
      </div>
    </div>
  );
}
