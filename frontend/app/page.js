import { ArchitectureSection } from "@/components/landing/ArchitectureSection";
import { CapabilitiesSection } from "@/components/landing/CapabilitiesSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { TestingAnalyticsSection } from "@/components/landing/TestingAnalyticsSection";
import { WorkflowSection } from "@/components/landing/WorkflowSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <CapabilitiesSection />
        <TestingAnalyticsSection />
        <WorkflowSection />
        <ArchitectureSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
