import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

export default function ProductHero() {
  return (
    <section className="bg-[#f1f5ff]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
            <ShieldCheck size={16} />
            THE NEXBIT
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-[1.13] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
            A smarter approach to{" "}
            <span className="text-blue-600">digital security.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Discover The Nexbit and explore a more informed approach to digital
            security, online safety, privacy and device protection.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/download"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Explore Downloads
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/features"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700"
            >
              Explore Features
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle2 size={17} className="text-green-600" />
              Security focused
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle2 size={17} className="text-green-600" />
              Simple experience
            </div>
          </div>
        </div>

        {/* Product illustration */}
        <div className="mx-auto w-full max-w-[510px]">
          <div className="rounded-[28px] border border-white bg-white p-5 shadow-xl shadow-blue-900/10 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <ShieldCheck size={27} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">The Nexbit</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Digital Security
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                Security
              </span>
            </div>

            <div className="py-10 text-center">
              <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-blue-50 bg-blue-100">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-white">
                  <ShieldCheck size={52} strokeWidth={1.6} />
                </div>
              </div>

              <h2 className="mt-7 text-2xl font-bold text-slate-900">
                Your digital world
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Explore security. Build safer habits.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <ScanSearch size={23} className="text-blue-600" />
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Threat Awareness
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Learn about digital threats
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <LockKeyhole size={23} className="text-blue-600" />
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Online Privacy
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Understand privacy basics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
