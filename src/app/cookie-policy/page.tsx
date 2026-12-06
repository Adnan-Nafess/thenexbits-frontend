import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalPageContent from "@/components/legal/LegalPageContent";
import { createPageMetadata } from "@/lib/metadata";
import { getLegalContent } from "@/services/legal.service";

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description:
    "Learn how The Nexbit website uses essential cookies and browser storage.",
  path: "/cookie-policy",
});

export default async function CookiePolicyPage() {
  const content = await getLegalContent("cookie-policy");

  return (
    <>
      <Header />
      <LegalPageContent content={content} />
      <Footer />
    </>
  );
}
