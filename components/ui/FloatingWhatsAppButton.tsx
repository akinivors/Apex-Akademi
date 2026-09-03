"use client";

import { MessageCircle } from "lucide-react";

import { SITE_CONFIG } from "@/data/siteConfig";
import { logLead } from "@/utils/logLead";
import { buildWhatsAppLink } from "@/utils/whatsapp";

export default function FloatingWhatsAppButton() {
  const whatsappHref = buildWhatsAppLink({
    phone: SITE_CONFIG.whatsappPhone,
    text: "Merhaba, Apex Akademi hakkında bilgi almak istiyorum.",
  });

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp'tan bize ulaşın"
      onClick={() => logLead({ source: "floating_button" })}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1EBE5A] hover:shadow-xl sm:bottom-6 sm:right-6"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <MessageCircle className="relative" size={28} fill="white" strokeWidth={0} />
    </a>
  );
}
