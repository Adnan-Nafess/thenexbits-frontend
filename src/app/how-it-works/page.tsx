import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import HowItWorksHero from "@/components/how-it-works/HowItWorksHero";
import HowItWorksSections from "@/components/how-it-works/HowItWorksSections";

import { getHowItWorksContent } from "@/services/howItWorks.service";

export const metadata: Metadata = {
  title: "How It Works | The Nexbit",
  description:
    "Learn how to get started with The Nexbit, from downloading and installing the desktop application to understanding its trial activation process.",
};

export default async function HowItWorksPage() {
  const content = await getHowItWorksContent();

  return (
    <>
      <Header />

      <main>
        <HowItWorksHero content={content.hero} />
        <HowItWorksSections content={content} />
      </main>

      <Footer />
    </>
  );
}
