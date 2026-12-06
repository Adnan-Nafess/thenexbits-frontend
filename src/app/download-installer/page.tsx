import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DownloadSections from "@/components/download/DownloadSections";
import { createPageMetadata } from "@/lib/metadata";
import { getDownloadContent } from "@/services/download.service";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getDownloadContent();

  return createPageMetadata({
    title: "Download Center",
    description: content.hero.description,
    path: "/download-installer",
    noIndex: content.release === null,
  });
}

export default async function DownloadPage() {
  const content = await getDownloadContent();

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-[#f1f5ff] px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[1100px]">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              {content.hero.eyebrow}
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-5xl lg:text-6xl">
              {content.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {content.hero.description}
            </p>
          </div>
        </section>
        <DownloadSections content={content} />
      </main>
      <Footer />
    </>
  );
}
