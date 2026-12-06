import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/faq/FaqAccordion";
import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { getFaqContent } from "@/services/faq.service";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers about The Nexbit product information, downloads, plans and website support.",
  path: "/faq",
});

export default async function FaqPage() {
  const content = await getFaqContent();

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-[#f1f5ff] px-5 py-16 text-center sm:px-8 lg:py-20">
          <div className="mx-auto max-w-[760px]">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              {content.eyebrow}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101b38] sm:text-5xl">
              {content.title}
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-600">
              {content.description}
            </p>
          </div>
        </section>

        <section className="bg-[#F3F6FB] px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-[900px]">
            <FaqAccordion items={content.items} />
            <div className="mt-8 text-center">
              <p className="text-sm text-slate-600">Still have questions?</p>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline"
              >
                Contact The Nexbit team
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
