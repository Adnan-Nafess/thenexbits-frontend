import Link from "next/link";
import { ArrowRight, ShieldCheck, Monitor, Laptop } from "lucide-react";

export default function ProductClosing() {
  return (
    <>
      {/* Digital experience */}
      <section className="px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              Digital Experience
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              Stay informed in a connected world.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              From everyday browsing to work and personal activities,
              understanding digital security can help you make better decisions
              when using technology.
            </p>

            <Link
              href="/how-it-works"
              className="mt-8 inline-flex min-h-14 items-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              See How It Works
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#eef3ff] p-7">
              <Monitor size={32} className="text-blue-600" />

              <h3 className="mt-5 font-bold text-slate-900">Desktop</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Understand security in your everyday desktop experience.
              </p>
            </div>

            <div className="mt-9 rounded-2xl bg-slate-900 p-7 text-white">
              <Laptop size={32} className="text-blue-300" />

              <h3 className="mt-5 font-bold">Laptop</h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Learn about safer habits while working and browsing.
              </p>
            </div>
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
            Take the next step towards digital security.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Explore The Nexbit, discover helpful resources and find the
            information you need to get started.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/download"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Visit Download Center
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-600 px-7 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
