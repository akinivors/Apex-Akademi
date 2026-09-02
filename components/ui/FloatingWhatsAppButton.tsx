import { MessageCircle } from "lucide-react";

import { buildWhatsAppLink } from "@/utils/whatsapp";

const WHATSAPP_PHONE = "905402303035";

export default function FloatingWhatsAppButton() {
  const whatsappHref = buildWhatsAppLink({
    phone: WHATSAPP_PHONE,
    text: "Merhaba, Apex Akademi hakkında bilgi almak istiyorum.",
  });

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp'tan bize ulaşın"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl sm:bottom-6 sm:right-6"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <MessageCircle className="relative" size={28} fill="white" strokeWidth={0} />
    </a>
  );
}
