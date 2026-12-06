import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalPageContent from "@/components/legal/LegalPageContent";
import { createPageMetadata } from "@/lib/metadata";
import { getLegalContent } from "@/services/legal.service";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing The Nexbit website, 10-day free trials, and annual subscriptions.",
  path: "/terms",
});

export default async function TermsPage() {
  const content = await getLegalContent("terms");

  return (
    <>
      <Header />
      <LegalPageContent content={content} />
      <Footer />
    </>
  );
}
