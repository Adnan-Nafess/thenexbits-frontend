import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CircleHelp,
  FileCheck2,
  Laptop,
  ShieldCheck,
} from "lucide-react";

import type { PricingContent } from "@/services/pricing.service";

const checklistIcons = {
  laptop: Laptop,
  shield: ShieldCheck,
  file: FileCheck2,
} as const;

type Props = {
  comparison: PricingContent["comparison"];
  checklist: PricingContent["checklist"];
  faqs: PricingContent["faqs"];
  closing: PricingContent["closing"];
};

export default function PricingDetails({
  comparison,
  checklist,
  faqs,
  closing,
}: Props) {
  return (
    <>
      <section className="bg-slate-50 px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              {comparison.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              {comparison.title}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {comparison.description}
            </p>
          </div>

          <div className="mt-12 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="min-w-[640px]">
              <div className="grid grid-cols-4 bg-slate-950 px-6 py-5 text-sm font-semibold text-white md:px-8">
                <div>Feature</div>
                <div className="text-center">Antivirus</div>
                <div className="text-center text-blue-300">Total Security</div>
                <div className="text-center">Business</div>
              </div>

              {comparison.rows.map((row, index) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-4 items-center gap-2 px-6 py-5 text-xs md:px-8 md:text-sm ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50"
                  }`}
                >
                  <div className="font-semibold text-slate-800">{row.label}</div>
                  <div className="text-center leading-6 text-slate-600">
                    {row.antivirus}
                  </div>
                  <div className="text-center font-semibold leading-6 text-blue-700">
                    {row.totalSecurity}
                  </div>
                  <div className="text-center leading-6 text-slate-600">
                    {row.business}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-slate-500">
            {comparison.footnote}
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                {checklist.eyebrow}
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
                {checklist.title}
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                {checklist.description}
              </p>

              <div className="mt-8 space-y-6">
                {checklist.items.map((item) => {
                  const Icon = checklistIcons[item.icon];

                  return (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl bg-[#f2f7ff] p-8 md:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <CircleHelp size={28} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-slate-950">
                {checklist.helpCardTitle}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {checklist.helpCardDescription}
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/products"
                  className="flex items-center justify-between rounded-xl bg-white px-5 py-4 font-semibold text-slate-800 transition hover:text-blue-700"
                >
                  Explore Product Overview
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/contact"
                  className="flex items-center justify-between rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
                >
                  Contact The Nexbit
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              {faqs.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              {faqs.title}
            </h2>

            <p className="mt-4 leading-8 text-slate-600">{faqs.description}</p>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.items.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {faq.question}
                  <ArrowDown
                    size={19}
                    className="shrink-0 text-blue-600 transition-transform group-open:rotate-180"
                  />
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-12 text-center text-white md:flex-row md:px-12 md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{closing.title}</h2>
            <p className="mt-3 max-w-2xl leading-7 text-blue-100">
              {closing.description}
            </p>
          </div>

          <Link
            href={closing.ctaHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            {closing.ctaLabel}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
