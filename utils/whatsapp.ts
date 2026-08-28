import type { WhatsAppMessage } from "@/types";

export function buildWhatsAppLink({ phone, text }: WhatsAppMessage): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
