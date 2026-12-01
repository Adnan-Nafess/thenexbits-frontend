import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  Info,
  ShieldCheck,
} from "lucide-react";

const trialPoints = [
  "10-day trial period",
  "Explore the desktop application",
  "Review available product capabilities",
  "Follow the approved trial activation process",
];

export default function PricingPlans() {
  return (
    <section className="bg-white px-6 py-20 md:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Plans & Options
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Start with a free trial
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Get familiar with The Nexbit before reviewing the available
            subscription options. Paid plan details will be published once they
            are officially confirmed.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-7 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-white p-8 shadow-xl shadow-blue-900/5 md:p-10">
            <div className="absolute right-0 top-0 rounded-bl-2xl bg-blue-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Trial option
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Clock3 size={28} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-slate-950">
              Free Trial
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              A starting point for exploring The Nexbit desktop application and
              understanding its available capabilities.
            </p>

            <div className="mt-7 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-tight text-slate-950">
                Free
              </span>
              <span className="pb-2 text-sm text-slate-500">/ 10 days</span>
            </div>

            <div className="my-8 h-px bg-slate-100" />

            <p className="mb-5 text-sm font-bold text-slate-800">
              Trial information
            </p>

            <ul className="space-y-4">
              {trialPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span className="text-sm leading-6 text-slate-600">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/download"
              className="mt-9 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Visit Download Center
              <ArrowRight size={18} />
            </Link>

            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Trial activation instructions will be provided with the approved
              product workflow.
            </p>
          </div>

          <div className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm">
              <CreditCard size={27} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-slate-950">
              Paid Subscription Plans
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Subscription options are being prepared. Final plan names,
              pricing, billing periods, device limits, and included capabilities
              will be published after confirmation.
            </p>

            <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white p-6">
              <div className="flex items-center gap-3">
                <Info className="shrink-0 text-blue-600" size={21} />
                <p className="font-semibold text-slate-800">
                  Plan details coming soon
                </p>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                We will display verified subscription information here instead
                of showing unconfirmed prices or features.
              </p>
            </div>

            <div className="mt-7 space-y-4">
              {[
                "Official subscription pricing",
                "Billing duration and device limits",
                "Plan-wise feature comparison",
                "Purchase and activation guidance",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <span className="text-sm leading-6 text-slate-600">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-4 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
            >
              Ask About Plans
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-5xl items-start gap-3 rounded-2xl bg-blue-50 p-5">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={21} />
          <p className="text-sm leading-7 text-slate-600">
            This website provides product and plan information. Online checkout
            and payment processing are not available here. Subscription purchase
            and activation are handled through the approved external process.
          </p>
        </div>
      </div>
    </section>
  );
}
