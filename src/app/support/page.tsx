import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SupportSections from "@/components/support/SupportSections";
import { createPageMetadata } from "@/lib/metadata";
import { getSupportContent } from "@/services/support.service";

export const metadata = createPageMetadata({
  title: "Support",
  description:
    "Find product guidance, download information, installation help and contact options for The Nexbit.",
  path: "/support",
});

export default async function SupportPage() {
  const content = await getSupportContent();

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-[#f1f5ff] px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[1100px]">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              {content.eyebrow}
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {content.description}
            </p>
          </div>
        </section>
        <SupportSections content={content} />
      </main>
      <Footer />
    </>
  );
}
