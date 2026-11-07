import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { OpeningHoursSection } from '@/components/sections/OpeningHoursSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { LazyContactSection } from '@/components/sections/lazy';
import { PricingSection } from '@/components/sections/PricingSection';
import { FaqSection } from '@/components/sections/FaqSection';

export default function Home() {
  return (
    <div className="min-h-screen">
      
      
      {/* Hero Section */}
      <HeroSection />

      {/* About / Business Overview */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Opening Hours Timetable */}
      <OpeningHoursSection />

      {/* Combined Membership Packages & VIP Offers */}
      <PricingSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* FAQ Section */}
      <FaqSection />

      {/* Contact Section */}
      <LazyContactSection />

      {/* Footer */}
    </div>
  );
}
