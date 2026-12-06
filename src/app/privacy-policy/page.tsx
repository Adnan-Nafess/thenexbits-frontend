import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalPageContent from "@/components/legal/LegalPageContent";
import { createPageMetadata } from "@/lib/metadata";
import { getLegalContent } from "@/services/legal.service";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How The Nexbit protects your privacy, handles cloud threat hashes, and secures customer data.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const content = await getLegalContent("privacy-policy");

  return (
    <>
      <Header />
      <LegalPageContent content={content} />
      <Footer />
    </>
  );
}
