import ContactSection from "@/components/public/sections/contact-section";
import FeaturedWorksSection from "@/components/public/sections/featured-works-section";
import HeroSection from "@/components/public/sections/hero-section";
import ServicesSection from "@/components/public/sections/services-section";
import TrustPriority from "@/components/trust-priority";
import WhoIsJovioFor from "@/components/who-is-jovio-for";
import WhyWorkWithUs from "@/components/why-work-with-us";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <ServicesSection />
      <FeaturedWorksSection />
      <TrustPriority />
      <WhoIsJovioFor />
      <WhyWorkWithUs />
      <ContactSection />
    </main>
  );
}