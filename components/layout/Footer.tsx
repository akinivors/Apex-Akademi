import { Globe } from "lucide-react";

import InstagramIcon from "@/components/icons/InstagramIcon";

const QUICK_LINKS = [
  { label: "Eğitimler", href: "#egitimler" },
  { label: "Turlar", href: "#turlar" },
  { label: "Kadromuz", href: "#kadromuz" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-dark py-12 text-light/70">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-2xl font-extrabold italic text-accent">
            Apex Akademi
          </p>
          <p className="mt-3 max-w-xs text-sm">
            Birlikte geziyor, birlikte keşfediyoruz.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-light">
            Hızlı Bağlantılar
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm transition-colors hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-light">
            Sosyal Medya
          </h3>
          <div className="mt-4 flex gap-4">
            <a
              href="https://www.instagram.com/apexakademiizmir/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-accent"
            >
              <InstagramIcon size={22} />
            </a>
            <a
              href="https://www.facebook.com/apexakademiizmir"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-colors hover:text-accent"
            >
              <Globe size={22} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-800 pt-8 text-center text-sm">
        © 2026 Apex Akademi. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
