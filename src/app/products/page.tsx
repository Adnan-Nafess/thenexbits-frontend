import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import ProductHero from "@/components/products/ProductHero";
import ProductOverview from "@/components/products/ProductOverview";
import ProductClosing from "@/components/products/ProductClosing";

export const metadata: Metadata = {
  title: "Products | The Nexbit",
  description:
    "Discover The Nexbit's approach to digital security, online safety, privacy and device protection.",
};

export default function ProductsPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="overflow-hidden bg-white">
        <ProductHero />
        <ProductOverview />
        <ProductClosing />
      </main>

      <Footer />
    </>
  );
}
