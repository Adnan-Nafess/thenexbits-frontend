import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import FeaturesHero from "@/components/features/FeaturesHero";
import FeaturesGrid from "@/components/features/FeaturesGrid";
import FeaturesClosing from "@/components/features/FeaturesClosing";

export const metadata: Metadata = {
  title: "Features | The Nexbit",
  description:
    "Explore digital security topics including antivirus scanning, web protection, scam awareness, privacy and device performance with The Nexbit.",
};

export default function FeaturesPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="overflow-hidden bg-white">
        <FeaturesHero />
        <FeaturesGrid />
        <FeaturesClosing />
      </main>

      <Footer />
    </>
  );
}
