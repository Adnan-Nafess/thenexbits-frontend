import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import PricingHero from "@/components/pricing/PricingHero";
import PricingPlans from "@/components/pricing/PricingPlans";
import PricingDetails from "@/components/pricing/PricingDetails";
import { getPricingContent } from "@/services/pricing.service";

export const metadata: Metadata = {
  title: "Pricing & Plans | The Nexbit",
  description:
    "Compare The Nexbit Antivirus, Total Security, and Business plans—all starting with a free 10-day trial and backed by a 30-day money-back guarantee.",
};

export default async function PricingPage() {
  const content = await getPricingContent();

  return (
    <>
      <Header />

      <main id="main-content">
        <PricingHero content={content.hero} />
        <PricingPlans content={content.plansSection} />
        <PricingDetails
          comparison={content.comparison}
          checklist={content.checklist}
          faqs={content.faqs}
          closing={content.closing}
        />
      </main>

      <Footer />
    </>
  );
}
