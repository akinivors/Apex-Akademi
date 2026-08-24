"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Eğitimler", href: "#egitimler" },
  { label: "Turlar", href: "#turlar" },
  { label: "Kadromuz", href: "#kadromuz" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary/95 backdrop-blur-sm shadow-lg shadow-black/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="text-2xl font-extrabold italic tracking-tight">
          <span className="text-accent">Apex</span>{" "}
          <span className="text-light">Akademi</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-light transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#iletisim"
          className="hidden rounded-md bg-accent px-5 py-2.5 font-semibold text-light transition-colors hover:bg-red-700 lg:inline-block"
        >
          Hemen İletişime Geç
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="text-light lg:hidden"
          aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-light/10 bg-primary/95 backdrop-blur-sm lg:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-md px-2 py-3 text-light transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#iletisim"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-md bg-accent px-5 py-3 text-center font-semibold text-light transition-colors hover:bg-red-700"
              >
                Hemen İletişime Geç
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
