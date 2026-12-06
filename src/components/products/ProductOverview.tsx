import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ScanSearch,
  ShieldCheck,
  Globe,
  ShieldAlert,
  LockKeyhole,
  Gauge,
} from "lucide-react";

import type { ProductsContent } from "@/services/products.service";

const areaIcons = {
  scan: ScanSearch,
  shield: ShieldCheck,
  globe: Globe,
  alert: ShieldAlert,
  lock: LockKeyhole,
  gauge: Gauge,
} as const;

type Props = {
  overview: ProductsContent["overview"];
  securityAreas: ProductsContent["securityAreas"];
};

export default function ProductOverview({ overview, securityAreas }: Props) {
  return (
    <>
      {/* Introduction */}
      <section className="px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              {overview.eyebrow}
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              {overview.title}
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              {overview.description}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {overview.benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5"
              >
                <CheckCircle2 size={20} className="shrink-0 text-blue-600" />
                <p className="text-sm font-semibold text-slate-700">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security areas */}
      <section className="bg-[#f7f9ff] px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              {securityAreas.eyebrow}
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {securityAreas.title}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {securityAreas.description}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityAreas.items.map((area) => {
              const Icon = areaIcons[area.icon];

              return (
                <article
                  key={area.number}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-blue-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={26} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-900">
                    {area.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-600">
                    {area.description}
                  </p>

                  <Link
                    href="/features"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Learn more
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
