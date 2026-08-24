import { ShieldCheck, BadgeCheck } from "lucide-react";

export default function TrustBanner() {
  return (
    <div className="bg-dark py-4">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-4 text-center sm:flex-row sm:gap-3">
        <ShieldCheck className="text-accent" size={22} aria-hidden="true" />
        <p className="text-sm font-medium text-light sm:text-base">
          MEB ve Türkiye Motosiklet Federasyonu (TMF) Onaylı Eğitim Kurumu
        </p>
        <BadgeCheck className="text-accent" size={22} aria-hidden="true" />
      </div>
    </div>
  );
}
