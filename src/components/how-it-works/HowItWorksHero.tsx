import Link from "next/link";
import { ArrowRight, Download, Monitor, ShieldCheck } from "lucide-react";

type Props = {
  content: {
    eyebrow: string;
    title: string;
    description: string;
  };
};

export default function HowItWorksHero({ content }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#f2f7ff]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-blue-700">
            <ShieldCheck size={15} />
            {content.eyebrow}
          </span>

          <h1 className="mt-7 max-w-[600px] text-[38px] font-extrabold leading-[1.14] tracking-[-1.7px] text-[#101b38] sm:text-5xl lg:text-[54px]">
            {content.title}
          </h1>

          <p className="mt-6 max-w-[540px] text-[15px] leading-[1.9] text-slate-600 sm:text-base">
            {content.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#075cff] px-6 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Explore Product
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/pricing"
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-bold text-[#101b38] transition hover:border-blue-500 hover:text-blue-700"
            >
              View Plans
            </Link>
          </div>
        </div>

        {/* Process illustration */}
        <div className="mx-auto w-full max-w-[470px]">
          <div className="rounded-[26px] border border-blue-100 bg-white p-6 shadow-[0_25px_70px_rgba(15,45,100,0.10)] sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-extrabold text-[#101b38]">
                  THE NEXBIT
                </p>
                <p className="mt-1 text-xs text-slate-500">Getting started</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ShieldCheck size={24} />
              </div>
            </div>

            <div className="py-8">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[26px] bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-xl shadow-blue-600/20">
                <Monitor size={48} strokeWidth={1.7} />
              </div>

              <h2 className="mt-6 text-center text-xl font-bold text-[#101b38]">
                Your setup journey
              </h2>

              <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                Follow the product&apos;s documented steps to get started.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-600">
                  <Download size={19} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#101b38]">
                    Download & Install
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Begin with the approved installer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-600">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#101b38]">
                    Product Setup
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Follow the desktop application guidance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
