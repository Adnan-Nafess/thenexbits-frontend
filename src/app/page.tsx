import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import TrustBadges from "@/components/home/TrustBadges";
import FeatureOverview from "@/components/home/FeatureOverview";
import ScamProtection from "@/components/home/ScamProtection";
import AntivirusProtection from "@/components/home/AntivirusProtection";
import RansomwareShield from "@/components/home/RansomwareShield";
import PerformancePrivacy from "@/components/home/PerformancePrivacy";
import Certifications from "@/components/home/Certifications";
import PricingSection from "@/components/home/PricingSection";
import LinkChecker from "@/components/home/LinkChecker";
import SocialProofSection from "@/components/home/SocialProofSection";
import BusinessSection from "@/components/home/BusinessSection";
import GuidesSection from "@/components/home/GuidesSection";
import FAQSection from "@/components/home/FAQSection";
import BottomCTA from "@/components/home/BottomCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main id="main-content">
        <Hero />
        <TrustBadges />
        <FeatureOverview />
        <ScamProtection />
        <AntivirusProtection />
        <RansomwareShield />
        <PerformancePrivacy />
        <Certifications />
        <PricingSection />
        <LinkChecker />
        <SocialProofSection />
        <BusinessSection />
        <GuidesSection />
        <FAQSection />
        <BottomCTA />
        <Footer />
      </main>
    </>
  );
}
