import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import FocusAreas from "@/components/FocusAreas";
import GallerySection from "@/components/GallerySection";
import HeroBanner from "@/components/HeroBanner";
import ImpactStats from "@/components/ImpactStats";
import OurWork from "@/components/OurWork";
import SupportMission from "@/components/SupportMission";
import TestimonialsSection from "@/components/TestimonialsSection";
import VolunteersSection from "@/components/VolunteersSection";
import WhySupportUs from "@/components/WhySupportUs";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <HeroBanner />
      <FocusAreas />
      <AboutSection />
      <ImpactStats />
      <WhySupportUs />
      <OurWork />
      <GallerySection />
      <SupportMission />
      <TestimonialsSection />
      <VolunteersSection />
      <ContactSection />
    </main>
  );
}
