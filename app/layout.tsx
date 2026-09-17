import type { Metadata } from "next";
import { Rajdhani, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import GoogleAnalytics from "@/components/GoogleAnalytics";
import { courses } from "@/data/mockData";
import { SITE_CONFIG } from "@/data/siteConfig";

const rajdhani = Rajdhani({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const TITLE = "Apex Akademi | İzmir Motosiklet Sürüş Kursu ve Turları";
const DESCRIPTION =
  "İzmir'de 25 yıllık tecrübeyle motosiklet ileri sürüş eğitimi ve turlar. MEB/TMF onaylı, kapalı parkurlu güvenli sürüş akademisi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_CONFIG.siteUrl,
    siteName: "Apex Akademi",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Apex Akademi ile motosiklet sürüşü",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Apex Akademi",
  description: DESCRIPTION,
  url: SITE_CONFIG.siteUrl,
  telephone: SITE_CONFIG.phoneHref,
  email: SITE_CONFIG.email,
  image: `${SITE_CONFIG.siteUrl}/images/hero-kapak.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. İnce Mah. 1933 Sok. F16 Blok No:18/A",
    addressLocality: "Bayraklı, İzmir",
    addressRegion: "İzmir",
    addressCountry: "TR",
  },
  sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.facebookUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    bestRating: "5",
    reviewCount: "12",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Eğitim ve Tur Programları",
    itemListElement: courses.map((course) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: course.title,
        description: course.description,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`scroll-smooth ${rajdhani.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-light text-dark font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
