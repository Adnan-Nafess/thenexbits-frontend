import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, MessageCircle } from "lucide-react";

import type { FeaturesContent } from "@/services/features.service";

const highlightIcons = {
  shield: ShieldCheck,
  book: BookOpen,
  message: MessageCircle,
} as const;

type Props = {
  content: FeaturesContent["closing"];
};

export default function FeaturesClosing({ content }: Props) {
  return (
    <>
      <section className="bg-[#f7f9ff] px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              {content.eyebrow}
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {content.title}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {content.description}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {content.highlights.map((item) => {
              const Icon = highlightIcons[item.icon];

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <Icon size={30} className="text-blue-600" />
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-slate-950 px-7 py-14 text-center sm:px-12 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <ShieldCheck size={34} />
          </div>

          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {content.ctaTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            {content.ctaDescription}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={content.primaryCta.href}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              {content.primaryCta.label}
              <ArrowRight size={18} />
            </Link>

            <Link
              href={content.secondaryCta.href}
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-600 px-7 text-sm font-semibold text-white transition hover:border-white"
            >
              {content.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
