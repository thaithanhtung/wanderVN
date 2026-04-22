import { CtaBanner } from "@/components/landing/CtaBanner";
import { DestinationShowcase } from "@/components/landing/DestinationShowcase";
import { ExperienceStrip } from "@/components/landing/ExperienceStrip";
import { HeroSection } from "@/components/landing/HeroSection";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <DestinationShowcase />
        <ExperienceStrip />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  );
}
