import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Monitor,
  LockKeyhole,
} from "lucide-react";

import type { AboutHeroContent } from "@/services/about.service";

type AboutHeroProps = {
  content: AboutHeroContent;
};

export default function AboutHero({ content }: AboutHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#f2f7ff]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-indigo-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-blue-700">
            <ShieldCheck size={15} />
            {content.eyebrow}
          </span>

          <h1 className="mt-7 max-w-[620px] text-[38px] font-extrabold leading-[1.13] tracking-[-1.8px] text-[#101b38] sm:text-5xl lg:text-[56px]">
            {content.title}
          </h1>

          <p className="mt-6 max-w-[560px] text-[15px] leading-[1.9] text-slate-600 sm:text-base">
            {content.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={content.primaryCta.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#075cff] px-6 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              {content.primaryCta.label}
              <ArrowRight size={17} />
            </Link>

            <Link
              href={content.secondaryCta.href}
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-bold text-[#101b38] transition hover:border-blue-500 hover:text-blue-700"
            >
              {content.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Product information visual */}
        <div className="relative mx-auto w-full max-w-[490px]">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-200/40 blur-2xl" />

          <div className="relative rounded-[28px] border border-blue-100 bg-white p-6 shadow-[0_25px_70px_rgba(15,45,100,0.10)] sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <ShieldCheck size={26} />
                </div>

                <div>
                  <p className="text-sm font-extrabold text-[#101b38]">
                    THE NEXBIT
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Desktop security
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
                PRODUCT
              </span>
            </div>

            <div className="py-8">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-[30px] bg-gradient-to-br from-blue-500 to-blue-700 shadow-xl shadow-blue-600/20">
                <ShieldCheck
                  size={66}
                  strokeWidth={1.7}
                  className="text-white"
                />
              </div>

              <h2 className="mt-6 text-center text-2xl font-bold text-[#101b38]">
                Explore The Nexbit
              </h2>

              <p className="mx-auto mt-2 max-w-[280px] text-center text-sm leading-6 text-slate-500">
                Discover product information and explore security-related
                resources.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Monitor size={20} />
                </div>
                <span className="text-[10px] font-semibold text-slate-600">
                  Product
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <LockKeyhole size={20} />
                </div>
                <span className="text-[10px] font-semibold text-slate-600">
                  Security
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <BookOpen size={20} />
                </div>
                <span className="text-[10px] font-semibold text-slate-600">
                  Resources
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-indigo-300/30 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
