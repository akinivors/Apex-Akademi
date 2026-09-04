"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import WindingRoadDivider from "@/components/ui/WindingRoadDivider";
import { SITE_CONFIG } from "@/data/siteConfig";
import { logLead } from "@/utils/logLead";
import { buildWhatsAppLink } from "@/utils/whatsapp";

const COURSE_OPTIONS = [
  "Temel Sürüş",
  "Kapalı Alan",
  "İleri Sürüş",
  "Turlar",
];

const TRACK_FEATURES = [
  "2000 m² Kapalı Parkur",
  "Gece Aydınlatmalı",
  "Özel Asfalt Zemin",
];

const MAP_QUERY = encodeURIComponent(SITE_CONFIG.address);

type ContactFormState = {
  name: string;
  phone: string;
  course: string;
  message: string;
  consent: boolean;
};

const INITIAL_FORM_STATE: ContactFormState = {
  name: "",
  phone: "",
  course: COURSE_OPTIONS[0],
  message: "",
  consent: false,
};

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM_STATE);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      "Merhaba, Apex Akademi ile iletişime geçmek istiyorum.",
      "",
      `Ad Soyad: ${formData.name}`,
      `Telefon: ${formData.phone}`,
      `İlgilendiğim Eğitim: ${formData.course}`,
    ];

    if (formData.message.trim()) {
      lines.push(`Mesaj: ${formData.message}`);
    }

    const whatsappHref = buildWhatsAppLink({
      phone: SITE_CONFIG.whatsappPhone,
      text: lines.join("\n"),
    });

    logLead({
      source: "contact_form",
      serviceTitle: formData.course,
      name: formData.name,
      phone: formData.phone,
    });

    window.open(whatsappHref, "_blank", "noopener,noreferrer");
    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <section id="iletisim" className="relative scroll-mt-24 overflow-hidden bg-light py-24">
      <WindingRoadDivider className="pointer-events-none absolute inset-x-0 top-0 h-72 w-full -scale-x-100 text-primary/[0.07]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-dark sm:text-4xl">
          İletişim & Eğitim Alanımız
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white/60 p-8 shadow-sm">
            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-3 text-dark">
                <Phone className="shrink-0 text-accent" size={22} />
                <a
                  href={`tel:${SITE_CONFIG.phoneHref}`}
                  className="transition-colors duration-300 hover:text-accent"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-dark">
                <Mail className="shrink-0 text-accent" size={22} />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors duration-300 hover:text-accent"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-dark">
                <MapPin className="mt-1 shrink-0 text-accent" size={22} />
                <span>{SITE_CONFIG.address}</span>
              </li>
            </ul>

            <div className="relative mt-6 h-40 w-full overflow-hidden rounded-xl shadow-md md:h-48">
              <Image
                src="/images/ofis-disi.jpg"
                alt="Apex Akademi merkezi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <h3 className="mt-8 border-l-4 border-accent pl-4 text-lg font-bold text-dark">
              Pist ve Tesis Rehberi
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {TRACK_FEATURES.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary"
                >
                  <CheckCircle2 size={14} className="text-accent" />
                  {feature}
                </span>
              ))}
            </div>

            <iframe
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
              title="Apex Akademi Konum"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-6 h-64 w-full rounded-xl border-0 shadow-md md:h-80"
            />
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-dark"
                >
                  Ad Soyad
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-dark transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-dark"
                >
                  Telefon Numarası
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-dark transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="course"
                  className="mb-1.5 block text-sm font-medium text-dark"
                >
                  İlgilendiğiniz Eğitim
                </label>
                <div className="relative">
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-md border border-gray-300 px-4 py-2.5 pr-10 text-dark transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  >
                    {COURSE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-accent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-dark"
                >
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-md border border-gray-300 px-4 py-2.5 text-dark transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-dark/70">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                />
                <span>
                  <Link
                    href="/kvkk"
                    target="_blank"
                    className="font-semibold text-accent hover:underline"
                  >
                    KVKK Aydınlatma Metni
                  </Link>
                  &apos;ni okudum, kişisel verilerimin işlenmesini kabul
                  ediyorum.
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-accent py-3 font-semibold text-light transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg hover:shadow-accent/30"
              >
                <MessageCircle size={18} />
                WhatsApp&apos;tan Gönder
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
