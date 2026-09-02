import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import type { Course } from "@/types";
import { buildWhatsAppLink } from "@/utils/whatsapp";

const WHATSAPP_PHONE = "905402303035";

const TYPE_LABELS: Record<Course["type"], string> = {
  egitim: "Eğitim",
  tur: "Tur",
};

export default function ServiceCard({ course }: { course: Course }) {
  const isTour = course.type === "tur";

  const whatsappHref = buildWhatsAppLink({
    phone: WHATSAPP_PHONE,
    text: isTour
      ? `Merhaba, ${course.title} için güncel tarihleri öğrenmek istiyorum.`
      : `Merhaba, ${course.title} hakkında bilgi almak istiyorum.`,
  });

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={course.imagePath}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute right-3 top-3 rounded-full bg-dark/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-light backdrop-blur-sm">
          {TYPE_LABELS[course.type]}
        </span>

        {course.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-light shadow-md">
            {course.badge}
          </span>
        )}
      </div>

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
          className="mt-6 block w-full rounded-md bg-accent px-4 py-3 text-center font-semibold text-light transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg hover:shadow-accent/30"
        >
          {isTour ? "WhatsApp'tan Tarihleri Öğren" : "WhatsApp'tan Bilgi Al"}
        </a>
      </div>
    </div>
  );
}
