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
import { getHomeContent } from "@/services/home.service";

export default async function Home() {
  const content = await getHomeContent();

  return (
    <>
      <Header />

      <main id="main-content">
        <Hero content={content.hero} />
        <TrustBadges badges={content.trustBadges} />
        <FeatureOverview content={content.featureOverview} />
        <ScamProtection content={content.scamProtection} />
        <AntivirusProtection content={content.antivirusProtection} />
        <RansomwareShield content={content.ransomwareShield} />
        <PerformancePrivacy content={content.performancePrivacy} />
        <Certifications content={content.certifications} />
        <PricingSection content={content.pricing} />
        <LinkChecker content={content.linkChecker} />
        <SocialProofSection content={content.socialProof} />
        <BusinessSection content={content.business} />
        <GuidesSection content={content.guides} />
        <FAQSection content={content.faq} />
        <BottomCTA content={content.bottomCta} />
        <Footer />
      </main>
    </>
  );
}
