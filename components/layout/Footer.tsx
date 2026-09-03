import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";

import GridOverlay from "@/components/ui/GridOverlay";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { SITE_CONFIG } from "@/data/siteConfig";

const QUICK_LINKS = [
  { label: "Anasayfa", href: "#" },
  { label: "Eğitimler", href: "#egitimler" },
  { label: "Turlar", href: "#turlar" },
  { label: "Kadromuz", href: "#kadromuz" },
  { label: "Galeri", href: "#galeri" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gray-800 bg-dark py-12 text-light/70">
      <GridOverlay />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Image
            src="/brand/apex-logo-white.png"
            alt="Apex Akademi"
            width={904}
            height={482}
            className="h-11 w-auto"
          />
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
                <a
                  href={link.href}
                  className="text-sm transition-colors duration-300 hover:text-accent"
                >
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
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-all duration-300 hover:scale-110 hover:text-accent"
            >
              <InstagramIcon size={22} />
            </a>
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-all duration-300 hover:scale-110 hover:text-accent"
            >
              <Globe size={22} />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-10 flex flex-col items-center gap-3 border-t border-gray-800 pt-8 text-center text-sm">
        <p>© 2026 Apex Akademi. Tüm hakları saklıdır.</p>
        <Link
          href="/kvkk"
          className="text-xs text-light/50 transition-colors duration-300 hover:text-accent"
        >
          KVKK Aydınlatma Metni
        </Link>
      </div>
    </footer>
  );
}
