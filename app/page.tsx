import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/sections/ContactSection";
import FAQSection from "@/components/sections/FAQSection";
import GallerySection from "@/components/sections/GallerySection";
import Hero from "@/components/sections/Hero";
import PhilosophySection from "@/components/sections/PhilosophySection";
import ServicesSection from "@/components/sections/ServicesSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import TrustBanner from "@/components/sections/TrustBanner";
import FloatingWhatsAppButton from "@/components/ui/FloatingWhatsAppButton";
import RacingStripeDivider from "@/components/ui/RacingStripeDivider";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <TrustBanner />
      <ServicesSection />
      <PhilosophySection />
      <TeamSection />
      <GallerySection />
      <RacingStripeDivider className="h-4" />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
