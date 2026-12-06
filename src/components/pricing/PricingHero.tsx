import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import type { PricingContent } from "@/services/pricing.service";

type Props = {
  content: PricingContent["hero"];
};

export default function PricingHero({ content }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#f3f8ff]">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:py-28">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700">
            <ShieldCheck size={16} />
            {content.badge}
          </span>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
            {content.titlePrefix}{" "}
            <span className="text-blue-600">{content.titleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
            {content.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={content.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              {content.primaryCta.label}
              <ArrowRight size={18} />
            </Link>

            <Link
              href={content.secondaryCta.href}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
            >
              {content.secondaryCta.label}
            </Link>
          </div>

          <p className="mt-5 text-sm text-slate-500">{content.trialNote}</p>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-2xl shadow-blue-900/10 md:p-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  {content.cardEyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  {content.cardTitle}
                </h2>
              </div>

              <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                <ShieldCheck size={30} />
              </div>
            </div>

            <div className="my-8 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-7 text-white">
              <p className="text-sm font-medium text-blue-100">
                {content.trialBadge}
              </p>
              <p className="mt-3 text-5xl font-bold">{content.trialDuration}</p>
              <p className="mt-3 text-sm leading-6 text-blue-100">
                {content.trialSummary}
              </p>
            </div>

            <div className="space-y-4">
              {content.trialBullets.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-bold text-green-600">
                    ✓
                  </span>
                  <p className="text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>

            <p className="mt-7 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400">
              {content.cardFootnote}
            </p>
          </div>

          <div className="absolute -bottom-5 -right-3 -z-10 h-32 w-32 rounded-full bg-blue-300/40 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
