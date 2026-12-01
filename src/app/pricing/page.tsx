import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import PricingHero from "@/components/pricing/PricingHero";
import PricingPlans from "@/components/pricing/PricingPlans";
import PricingDetails from "@/components/pricing/PricingDetails";

export const metadata: Metadata = {
  title: "Pricing & Plans | The Nexbit",
  description:
    "Explore The Nexbit 10-day free trial and learn about upcoming subscription options, plan details, and product information.",
};

export default function PricingPage() {
  return (
    <>
      <Header />

      <main>
        <PricingHero />
        <PricingPlans />
        <PricingDetails />
      </main>

      <Footer />
    </>
  );
}
