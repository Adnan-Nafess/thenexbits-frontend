import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import FeaturesHero from "@/components/features/FeaturesHero";
import FeaturesGrid from "@/components/features/FeaturesGrid";
import FeaturesClosing from "@/components/features/FeaturesClosing";
import { getFeaturesContent } from "@/services/features.service";

export const metadata: Metadata = {
  title: "Features | The Nexbit",
  description:
    "Explore The Nexbit antivirus modules: real-time malware guard, ransomware vault, phishing web shield, remote-scam blocker, and PC tune-up tools.",
};

export default async function FeaturesPage() {
  const content = await getFeaturesContent();

  return (
    <>
      <Header />

      <main id="main-content" className="overflow-hidden bg-white">
        <FeaturesHero content={content.hero} />
        <FeaturesGrid groups={content.groups} />
        <FeaturesClosing content={content.closing} />
      </main>

      <Footer />
    </>
  );
}
