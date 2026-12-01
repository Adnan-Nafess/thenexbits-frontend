import Link from "next/link";
import { ArrowRight, ArrowDownToLine, ShieldCheck, Check } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
      <div className="relative mx-auto max-w-[1136px] overflow-hidden rounded-[24px] bg-[#0B1738] px-6 py-14 text-center sm:px-12 lg:py-16">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#0757FF] opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#0757FF] opacity-20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[720px]">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D3F91] text-white">
            <ShieldCheck size={30} strokeWidth={1.8} />
          </div>

          <p className="mb-4 text-[11px] font-extrabold tracking-[1.7px] text-[#8EAEFF]">
            TAKE THE NEXT STEP
          </p>

          <h2 className="text-[32px] font-extrabold leading-[1.12] tracking-[-1.3px] text-white sm:text-[42px] lg:text-[48px]">
            Make your digital safety a priority
          </h2>

          <p className="mx-auto mt-5 max-w-[570px] text-[14px] leading-[1.8] text-[#C2CDE3] sm:text-[16px]">
            Explore The Nexbit Wings AV and discover desktop security designed
            for your everyday digital activities.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#pricing"
              className="inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#0757FF] px-7 text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#246EFF] sm:w-auto"
            >
              <ArrowDownToLine size={18} />
              Explore free trial
            </Link>

            <Link
              href="/pricing"
              className="inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full border border-[#7383A5] px-7 text-[14px] font-bold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Explore plans
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#C2CDE3]">
              <Check size={14} className="text-[#62D9A7]" />
              10-day free trial
            </span>

            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#C2CDE3]">
              <Check size={14} className="text-[#62D9A7]" />
              Desktop security
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
