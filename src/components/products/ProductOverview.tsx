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

const benefits = [
  "Simple and clear information",
  "Security-focused resources",
  "Easy-to-understand guidance",
  "A user-friendly experience",
];

const securityAreas = [
  {
    number: "01",
    icon: ScanSearch,
    title: "Threat Scanning",
    description:
      "Understand how security scanning helps identify suspicious files and potential digital threats.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Real-Time Protection",
    description:
      "Learn about protection approaches designed to identify potential threats during everyday device use.",
  },
  {
    number: "03",
    icon: Globe,
    title: "Web Protection",
    description:
      "Explore safer browsing practices and learn how to recognise suspicious websites.",
  },
  {
    number: "04",
    icon: ShieldAlert,
    title: "Scam Awareness",
    description:
      "Understand common online scams, deceptive links and suspicious digital activity.",
  },
  {
    number: "05",
    icon: LockKeyhole,
    title: "Privacy & Security",
    description:
      "Discover practical ways to protect personal information and improve your online privacy.",
  },
  {
    number: "06",
    icon: Gauge,
    title: "Device Performance",
    description:
      "Explore device maintenance and performance-related guidance for a smoother experience.",
  },
];

export default function ProductOverview() {
  return (
    <>
      {/* Introduction */}
      <section className="px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              About The Nexbit
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              Making digital security easier to understand.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Technology is part of almost everything we do. The Nexbit focuses
              on making digital security more approachable through clear
              information, useful resources and a simple experience.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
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
              Explore Security
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Explore the key areas of digital protection.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Get familiar with important security concepts and understand how
              they contribute to a safer digital experience.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityAreas.map((area) => {
              const Icon = area.icon;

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
