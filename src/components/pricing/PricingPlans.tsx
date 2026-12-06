import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import type { PricingContent } from "@/services/pricing.service";

type Props = {
  content: PricingContent["plansSection"];
};

export default function PricingPlans({ content }: Props) {
  return (
    <section className="bg-white px-6 py-20 md:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            {content.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            {content.title}
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            {content.description}
          </p>
        </div>

        <div className="mx-auto mt-14 grid gap-7 lg:grid-cols-3">
          {content.tiers.map((tier) => {
            const Icon = tier.id === "business" ? Building2 : ShieldCheck;

            return (
              <article
                key={tier.id}
                className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white p-8 md:p-9 ${
                  tier.highlighted
                    ? "border-2 border-blue-600 shadow-2xl shadow-blue-900/10"
                    : "border-slate-200 shadow-lg shadow-slate-900/5"
                }`}
              >
                {tier.badge && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-blue-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white">
                    {tier.badge}
                  </div>
                )}

                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-950">
                  {tier.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {tier.tagline}
                </p>

                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {tier.deviceLimit}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-950">
                    {tier.price}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {tier.period}
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  {tier.monthlyEquivalent}
                </p>

                <div className="my-7 h-px bg-slate-100" />

                <ul className="space-y-3.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      <span className="text-sm leading-6 text-slate-600">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.ctaHref}
                  className={`mt-9 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold transition ${
                    tier.highlighted
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-10 flex max-w-5xl items-start gap-3 rounded-2xl bg-blue-50 p-5">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={21} />
          <p className="text-sm leading-7 text-slate-600">
            {content.guaranteeBanner}
          </p>
        </div>
      </div>
    </section>
  );
}
