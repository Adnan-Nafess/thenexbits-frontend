import Link from "next/link";
import { ArrowRight, ShieldCheck, Monitor, Laptop } from "lucide-react";

import type { ProductsContent } from "@/services/products.service";

type Props = {
  experience: ProductsContent["experience"];
  closing: ProductsContent["closing"];
};

export default function ProductClosing({ experience, closing }: Props) {
  return (
    <>
      {/* Digital experience */}
      <section className="px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              {experience.eyebrow}
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              {experience.title}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {experience.description}
            </p>

            <Link
              href={experience.ctaHref}
              className="mt-8 inline-flex min-h-14 items-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              {experience.ctaLabel}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {experience.cards.map((card) => {
              const Icon = card.icon === "monitor" ? Monitor : Laptop;

              return (
                <div
                  key={card.title}
                  className={
                    card.dark
                      ? "mt-9 rounded-2xl bg-slate-900 p-7 text-white"
                      : "rounded-2xl bg-[#eef3ff] p-7"
                  }
                >
                  <Icon
                    size={32}
                    className={card.dark ? "text-blue-300" : "text-blue-600"}
                  />

                  <h3
                    className={`mt-5 font-bold ${
                      card.dark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-6 ${
                      card.dark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20 sm:px-10 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-slate-950 px-7 py-14 text-center sm:px-12 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <ShieldCheck size={34} />
          </div>

          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {closing.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            {closing.description}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href={closing.primaryCta.href}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              {closing.primaryCta.label}
              <ArrowRight size={18} />
            </Link>

            <Link
              href={closing.secondaryCta.href}
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-600 px-7 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              {closing.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
