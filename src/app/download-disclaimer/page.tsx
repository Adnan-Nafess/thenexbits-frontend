import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalPageContent from "@/components/legal/LegalPageContent";
import { createPageMetadata } from "@/lib/metadata";
import { getLegalContent } from "@/services/legal.service";

export const metadata = createPageMetadata({
  title: "Software Download Disclaimer",
  description:
    "Official distribution, SHA-256 verification, and Windows compatibility information for The Nexbit downloads.",
  path: "/download-disclaimer",
});

export default async function DownloadDisclaimerPage() {
  const content = await getLegalContent("download-disclaimer");

  return (
    <>
      <Header />
      <LegalPageContent content={content} />
      <Footer />
    </>
  );
}
