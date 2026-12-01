import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers3,
  Monitor,
  ShieldCheck,
  Target,
} from "lucide-react";

import type { AboutContent } from "@/services/about.service";

type AboutSectionsProps = {
  content: AboutContent;
};

const focusIcons = [
  Monitor,
  ShieldCheck,
  FileText,
  Layers3,
  BookOpen,
  CheckCircle2,
];

const approachIcons = [FileText, BookOpen, ShieldCheck, Target];

export default function AboutSections({ content }: AboutSectionsProps) {
  return (
    <>
      {/* Introduction */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
              {content.introduction.eyebrow}
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-4xl">
              {content.introduction.title}
            </h2>
          </div>

          <div className="space-y-5">
            {content.introduction.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[14px] leading-[2] text-slate-600 sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}

            <Link
              href="/products"
              className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
            >
              Discover the product
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* What You Can Explore */}
      <section className="bg-[#f6f9ff] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
              {content.focus.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101b38] sm:text-4xl">
              {content.focus.title}
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              {content.focus.description}
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.focus.cards.map((card, index) => {
              const Icon = focusIcons[index];

              return (
                <article
                  key={card.number}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition-colors hover:border-blue-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      {card.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-[#101b38]">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-7 text-slate-600">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Website Approach */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[740px] text-center">
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
              {content.approach.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101b38] sm:text-4xl">
              {content.approach.title}
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              {content.approach.description}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {content.approach.cards.map((card, index) => {
              const Icon = approachIcons[index];

              return (
                <article
                  key={card.number}
                  className="flex gap-5 rounded-2xl border border-slate-200 p-6 sm:p-8"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={23} />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-base font-bold text-[#101b38] sm:text-lg">
                        {card.title}
                      </h3>

                      <span className="text-xs font-bold text-slate-300">
                        {card.number}
                      </span>
                    </div>

                    <p className="mt-3 text-[13px] leading-7 text-slate-600">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#f2f7ff] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-8 rounded-[25px] bg-gradient-to-r from-[#075cff] to-[#1747bb] px-7 py-12 text-center text-white sm:px-12 lg:flex-row lg:text-left">
          <div className="max-w-[650px]">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {content.closing.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
              {content.closing.description}
            </p>
          </div>

          <Link
            href={content.closing.ctaHref}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            {content.closing.ctaLabel}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
