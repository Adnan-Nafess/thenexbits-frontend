import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function FeaturesHero() {
  return (
    <section className="bg-[#f1f5ff]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
            <ShieldCheck size={16} />
            THE NEXBIT FEATURES
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Explore a smarter approach to{" "}
            <span className="text-blue-600">digital protection.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Discover the important areas of digital security, from threat
            scanning and safer browsing to privacy and device performance.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#security-features"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Features
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/products"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700"
            >
              Explore The Nexbit
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["01", "Threat awareness"],
            ["02", "Web safety"],
            ["03", "Privacy"],
            ["04", "Performance"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="rounded-2xl border border-blue-100 bg-white p-5 text-center"
            >
              <p className="text-2xl font-bold text-blue-600">{number}</p>
              <p className="mt-2 text-sm font-semibold text-slate-700">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
