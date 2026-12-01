import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import AboutHero from "@/components/about/AboutHero";
import AboutSections from "@/components/about/AboutSections";

import { getAboutContent } from "@/services/about.service";

export const metadata: Metadata = {
  title: "About The Nexbit | Discover Our Product",
  description:
    "Learn about The Nexbit, explore its desktop security product information, feature explanations and digital safety resources.",
};

export default async function AboutPage() {
  const content = await getAboutContent();

  return (
    <>
      <Header />

      <main>
        <AboutHero content={content.hero} />
        <AboutSections content={content} />
      </main>

      <Footer />
    </>
  );
}
