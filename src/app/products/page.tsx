import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import ProductHero from "@/components/products/ProductHero";
import ProductOverview from "@/components/products/ProductOverview";
import ProductClosing from "@/components/products/ProductClosing";
import { getProductsContent } from "@/services/products.service";

export const metadata: Metadata = {
  title: "Products | The Nexbit",
  description:
    "Explore The Nexbit Antivirus & Total Security suite—real-time malware protection, ransomware shield, phishing blocking, and remote-access scam defense.",
};

export default async function ProductsPage() {
  const content = await getProductsContent();

  return (
    <>
      <Header />

      <main id="main-content" className="overflow-hidden bg-white">
        <ProductHero content={content.hero} />
        <ProductOverview
          overview={content.overview}
          securityAreas={content.securityAreas}
        />
        <ProductClosing
          experience={content.experience}
          closing={content.closing}
        />
      </main>

      <Footer />
    </>
  );
}
