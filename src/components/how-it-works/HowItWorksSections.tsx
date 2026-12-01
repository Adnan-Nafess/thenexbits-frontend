import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Info,
  Laptop,
  Mail,
  Monitor,
  ShieldCheck,
} from "lucide-react";

import type { HowItWorksContent } from "@/services/howItWorks.service";

type Props = {
  content: HowItWorksContent;
};

const stepIcons = [
  Download,
  Laptop,
  Monitor,
  Info,
  Mail,
  ShieldCheck,
  CheckCircle2,
];

export default function HowItWorksSections({ content }: Props) {
  return (
    <>
      {/* Introduction */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
              THE PROCESS
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-4xl">
              {content.introduction.title}
            </h2>
          </div>

          <p className="text-[14px] leading-[2] text-slate-600 sm:text-base">
            {content.introduction.description}
          </p>
        </div>
      </section>

      {/* Seven Steps */}
      <section className="bg-[#f6f9ff] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1050px]">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
              STEP BY STEP
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101b38] sm:text-4xl">
              From download to getting started
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-600">
              Follow the documented product journey. Some steps depend on the
              existing desktop application and licensing workflow.
            </p>
          </div>

          <div className="relative mt-14">
            <div className="absolute bottom-10 left-[27px] top-10 hidden w-px bg-blue-200 sm:block" />

            <div className="space-y-5">
              {content.steps.map((step, index) => {
                const Icon = stepIcons[index];

                return (
                  <article
                    key={step.number}
                    className="relative flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:gap-7 sm:p-7"
                  >
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={25} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-extrabold tracking-wider text-blue-600">
                          STEP {step.number}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            step.status === "website"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {step.status === "website"
                            ? "WEBSITE"
                            : "DESKTOP APPLICATION"}
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold text-[#101b38] sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-[13px] leading-7 text-slate-600 sm:text-sm">
                        {step.description}
                      </p>

                      <p className="mt-3 rounded-lg bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-500">
                        {step.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Trial Activation Notice */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-[1050px] items-start gap-5 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
            <Info size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#101b38] sm:text-xl">
              {content.activationNotice.title}
            </h2>

            <p className="mt-3 text-sm leading-8 text-slate-600">
              {content.activationNotice.description}
            </p>
          </div>
        </div>
      </section>

      {/* Preparation Checklist */}
      <section className="bg-[#f6f9ff] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
              BEFORE INSTALLATION
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-4xl">
              {content.preparation.title}
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              {content.preparation.description}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <ul className="space-y-5">
              {content.preparation.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <span className="text-sm leading-7 text-slate-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
            >
              Review Product Information
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-7 rounded-[25px] bg-gradient-to-r from-[#075cff] to-[#1747bb] px-7 py-12 text-center text-white sm:px-12 lg:flex-row lg:text-left">
          <div className="max-w-[650px]">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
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
