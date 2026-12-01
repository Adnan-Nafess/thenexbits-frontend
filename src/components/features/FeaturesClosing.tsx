import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, MessageCircle } from "lucide-react";

export default function FeaturesClosing() {
  return (
    <>
      <section className="bg-[#f7f9ff] px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              The Nexbit Experience
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Security information, made easier to explore.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Digital security involves more than one area. Understanding common
              risks and protection concepts can help you make informed decisions
              about your devices and online activities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <ShieldCheck size={30} className="text-blue-600" />
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Understand security
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Explore important security concepts and learn about common
                digital threats.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <BookOpen size={30} className="text-blue-600" />
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Learn at your pace
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Discover useful information about privacy, browsing and device
                security.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <MessageCircle size={30} className="text-blue-600" />
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Get in touch
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Have a question about The Nexbit? Visit our contact page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-slate-950 px-7 py-14 text-center sm:px-12 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <ShieldCheck size={34} />
          </div>

          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Discover more with The Nexbit.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Explore our product information, learn about digital security and
            find the resources you need.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-600 px-7 text-sm font-semibold text-white transition hover:border-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
