import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalPageContent from "@/components/legal/LegalPageContent";
import { createPageMetadata } from "@/lib/metadata";
import { getLegalContent } from "@/services/legal.service";

export const metadata = createPageMetadata({
  title: "End User License Agreement",
  description:
    "End User License Agreement (EULA) for The Nexbit desktop antivirus and security software.",
  path: "/eula",
});

export default async function EulaPage() {
  const content = await getLegalContent("eula");

  return (
    <>
      <Header />
      <LegalPageContent content={content} />
      <Footer />
    </>
  );
}
