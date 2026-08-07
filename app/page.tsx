import { AboutSection } from "@/components/about-section";
import { AppSection } from "@/components/app-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrustIndicators } from "@/components/trust-indicators";
import { WhyChooseUs } from "@/components/why-choose-us"; 

export default function Page() {
  return (
    <div className="bg-background min-h-screen">
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustIndicators />
        <ServicesSection />
        <AboutSection />
        <AppSection />
        <WhyChooseUs />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
