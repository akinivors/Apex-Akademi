"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

const COURSE_OPTIONS = [
  "Temel Sürüş",
  "Kapalı Alan",
  "İleri Sürüş",
  "Turlar",
];

const MAP_QUERY = encodeURIComponent("Bayraklı, İzmir");

type ContactFormState = {
  name: string;
  phone: string;
  course: string;
  message: string;
};

const INITIAL_FORM_STATE: ContactFormState = {
  name: "",
  phone: "",
  course: COURSE_OPTIONS[0],
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM_STATE);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="iletisim" className="bg-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-dark sm:text-4xl">
          İletişim & Eğitim Alanımız
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-3 text-dark">
                <Phone className="shrink-0 text-accent" size={22} />
                <a href="tel:+905402303035" className="hover:text-accent">
                  0540 230 30 35
                </a>
              </li>
              <li className="flex items-center gap-3 text-dark">
                <Mail className="shrink-0 text-accent" size={22} />
                <a
                  href="mailto:apexakademi2025@gmail.com"
                  className="hover:text-accent"
                >
                  apexakademi2025@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-dark">
                <MapPin className="mt-1 shrink-0 text-accent" size={22} />
                <span>
                  R. İnce Mah. 1933 Sok. F16 Blok No:18/A Bayraklı / İZMİR
                </span>
              </li>
            </ul>

            <iframe
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
              title="Apex Akademi Konum"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-6 h-64 w-full rounded-xl border-0 shadow-md md:h-80"
            />
          </div>

          <div className="rounded-xl bg-white p-8 shadow-lg">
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
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-dark focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-dark focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="course"
                  className="mb-1.5 block text-sm font-medium text-dark"
                >
                  İlgilendiğiniz Eğitim
                </label>
                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-dark focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  {COURSE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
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
                  className="w-full resize-none rounded-md border border-gray-300 px-4 py-2.5 text-dark focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-accent py-3 font-semibold text-light transition-colors hover:bg-red-700"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
