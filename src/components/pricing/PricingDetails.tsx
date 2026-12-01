import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CircleHelp,
  FileCheck2,
  Laptop,
  ShieldCheck,
} from "lucide-react";

const comparisonRows = [
  {
    label: "Plan availability",
    trial: "Available",
    paid: "To be confirmed",
  },
  {
    label: "Price",
    trial: "Free",
    paid: "To be confirmed",
  },
  {
    label: "Duration",
    trial: "10 days",
    paid: "To be confirmed",
  },
  {
    label: "Device limit",
    trial: "To be confirmed",
    paid: "To be confirmed",
  },
  {
    label: "Included capabilities",
    trial: "Refer to verified product information",
    paid: "To be confirmed",
  },
  {
    label: "Activation process",
    trial: "Subject to desktop workflow",
    paid: "To be confirmed",
  },
];

const faqs = [
  {
    question: "Is The Nexbit free to try?",
    answer:
      "The current product plan includes a 10-day free trial. Please visit the Download Center for the approved download and trial instructions.",
  },
  {
    question: "How long does the free trial last?",
    answer:
      "The trial period specified in the project requirements is 10 days. Any additional eligibility or activation conditions will be explained in the final product instructions.",
  },
  {
    question: "What happens after the trial expires?",
    answer:
      "The post-trial experience and available options are subject to confirmation from the product team. We will publish the verified information here.",
  },
  {
    question: "Can I purchase a subscription directly from this website?",
    answer:
      "No. This website does not process payments or provide online checkout. Subscription purchase and activation are handled through the approved external process.",
  },
  {
    question: "How many devices can I protect with a subscription?",
    answer:
      "Device limits have not yet been confirmed. The final subscription information will specify the applicable device limits for each plan.",
  },
  {
    question: "Where can I find download and installation instructions?",
    answer:
      "Visit the Download Center for the approved installer information and installation guidance once those details are published.",
  },
];

export default function PricingDetails() {
  return (
    <>
      <section className="bg-slate-50 px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Compare Options
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              Understand the available options
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Review the information currently available for the trial and
              upcoming subscription plans. Unconfirmed details are clearly
              marked rather than estimated.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-3 bg-slate-950 px-5 py-5 text-sm font-semibold text-white md:px-8">
              <div>Plan details</div>
              <div className="text-center">Free Trial</div>
              <div className="text-center">Paid Plans</div>
            </div>

            {comparisonRows.map((row, index) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 items-center gap-2 px-5 py-5 text-xs md:px-8 md:text-sm ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50"
                }`}
              >
                <div className="font-semibold text-slate-800">{row.label}</div>
                <div className="text-center leading-6 text-slate-600">
                  {row.trial}
                </div>
                <div className="text-center leading-6 text-slate-500">
                  {row.paid}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">
            Subscription details will be updated after official product and
            commercial confirmation.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Before You Choose
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
                Know what to check before selecting a plan
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Choosing a software plan should be based on your actual
                requirements. Once the subscription details are confirmed,
                review these important points before making a decision.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  {
                    icon: Laptop,
                    title: "Device compatibility",
                    description:
                      "Check the officially supported operating system and system requirements.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Included capabilities",
                    description:
                      "Understand which product capabilities are included in the selected subscription.",
                  },
                  {
                    icon: FileCheck2,
                    title: "Subscription conditions",
                    description:
                      "Review the billing period, device limits, renewal conditions, and applicable terms.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl bg-[#f2f7ff] p-8 md:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <CircleHelp size={28} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-slate-950">
                Need help understanding your options?
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Visit the relevant product pages to learn more about The Nexbit,
                or contact the team for enquiries about available subscription
                information.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/products"
                  className="flex items-center justify-between rounded-xl bg-white px-5 py-4 font-semibold text-slate-800 transition hover:text-blue-700"
                >
                  Explore Product Overview
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/contact"
                  className="flex items-center justify-between rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
                >
                  Contact The Nexbit
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              FAQs
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              Frequently asked questions
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Find answers to common questions about The Nexbit trial,
              subscriptions, and purchasing process.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {faq.question}
                  <ArrowDown
                    size={19}
                    className="shrink-0 text-blue-600 transition-transform group-open:rotate-180"
                  />
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-12 text-center text-white md:flex-row md:px-12 md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Ready to explore The Nexbit?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-blue-100">
              Visit the Download Center to review the available product download
              and trial information.
            </p>
          </div>

          <Link
            href="/download"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Visit Download Center
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
