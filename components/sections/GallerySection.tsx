import Image from "next/image";

import GridOverlay from "@/components/ui/GridOverlay";
import SectionKicker from "@/components/ui/SectionKicker";

const GALLERY_IMAGES = [
  {
    src: "/images/galeri-parkur-genis.jpg",
    alt: "Kapalı parkurda grup eğitimi",
    width: 1400,
    height: 1035,
  },
  {
    src: "/images/galeri-ileri-teknik.jpg",
    alt: "İleri sürüş teknik analizi",
    width: 1174,
    height: 1080,
  },
  {
    src: "/images/galeri-dost-kopek.jpg",
    alt: "Sürüş molasında dostluk anı",
    width: 883,
    height: 1200,
  },
  {
    src: "/images/galeri-goldwing.jpg",
    alt: "Eğitmen ve sürücü, kapalı alan çalışması",
    width: 1200,
    height: 879,
  },
  {
    src: "/images/galeri-ducati-selam.jpg",
    alt: "Yol sürüşünde selam veren sürücü",
    width: 1200,
    height: 1187,
  },
  {
    src: "/images/galeri-gokyuzu.jpg",
    alt: "Açık yolda tur sürüşü",
    width: 847,
    height: 1200,
  },
];

export default function GallerySection() {
  return (
    <section id="galeri" className="relative scroll-mt-24 overflow-hidden bg-dark py-24 text-light">
      <GridOverlay />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionKicker label="Galeri" theme="dark" />
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Sahadan Kareler
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-light/70">
            Eğitimlerimizden ve turlarımızdan gerçek anlar.
          </p>
        </div>

        <div className="mt-12 columns-2 gap-4 md:columns-3">
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.src}
              className="group mb-4 overflow-hidden rounded-xl break-inside-avoid"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
