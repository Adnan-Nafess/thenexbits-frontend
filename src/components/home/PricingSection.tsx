import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, Building2, Star } from "lucide-react";

const plans = [
  {
    name: "Antivirus",
    subtitle: "Essential PC protection",
    devices: "1 PC",
    duration: "1 year",
    price: "Contact for pricing",
    priceDescription: "For 1 PC / year",
    icon: ShieldCheck,
    popular: false,
    color: "#1680D9",
    sideColor: "#07549B",
    features: [
      "Real-time antivirus",
      "Web & phishing shield",
      "Ransomware shield",
      "USB scanning",
      "Email support",
    ],
  },
  {
    name: "Total Security",
    subtitle: "More protection for your devices",
    devices: "Up to 5 PCs",
    duration: "1 year",
    price: "Contact for pricing",
    priceDescription: "For up to 5 PCs / year",
    icon: ShieldCheck,
    popular: true,
    color: "#0757E8",
    sideColor: "#073A9B",
    features: [
      "Everything in Antivirus",
      "Anti-scam & remote access shield",
      "SMS alerts to family",
      "Clean-up & privacy tools",
      "Phone support",
    ],
  },
  {
    name: "Business",
    subtitle: "Protection for your organisation",
    devices: "5 PCs and up",
    duration: "1 year",
    price: "Request a quote",
    priceDescription: "Volume pricing available",
    icon: Building2,
    popular: false,
    color: "#263957",
    sideColor: "#14233F",
    features: [
      "Everything in Total Security",
      "Central admin console",
      "Licence management",
      "Locked policies",
      "Priority support",
    ],
  },
];

function ProductBox({
  name,
  color,
  sideColor,
  devices,
}: {
  name: string;
  color: string;
  sideColor: string;
  devices: string;
  popular: boolean;
}) {
  return (
    <div className="relative flex h-[175px] w-[145px] shrink-0 items-stretch">
      <div
        className="relative z-10 flex w-[132px] flex-col px-3 py-3 text-white shadow-[0_10px_20px_rgba(0,0,0,0.17)]"
        style={{ backgroundColor: color }}
      >
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={13} />
          <span className="text-[9px] font-extrabold tracking-tight">
            THE NEXBIT
          </span>
        </div>

        <div className="mx-auto mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFC43D] text-white">
          <ShieldCheck size={28} strokeWidth={2.2} />
        </div>

        <p className="mt-3 text-[13px] font-extrabold leading-tight">{name}</p>

        <p className="mt-1 text-[8px] font-bold tracking-wide text-white/90">
          2026 EDITION
        </p>

        <div className="mt-auto border-t border-white/30 pt-2 text-[8px] font-semibold">
          {devices} · 1 year
        </div>
      </div>

      <div
        className="absolute right-0 top-0 h-full w-[13px]"
        style={{ backgroundColor: sideColor }}
      />
    </div>
  );
}

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative w-full overflow-hidden bg-[#0B1738] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1136px]">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold text-[#D9E4FF]">
            <ShieldCheck size={14} className="text-[#FFC43D]" />
            CHOOSE YOUR PROTECTION
          </div>

          <h2 className="text-[34px] font-extrabold leading-tight tracking-[-1.4px] text-white sm:text-[42px] lg:text-[46px]">
            Find the right protection for your needs
          </h2>

          <p className="mx-auto mt-4 max-w-[580px] text-[14px] leading-7 text-[#B9C6DF] sm:text-[16px]">
            Compare Wings AV plans for individual PCs, multiple devices and
            business environments.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[12px] font-medium text-[#D3DDF0]">
            <span className="flex items-center gap-1.5">
              <Check size={15} className="text-[#42D99A]" />
              Three protection plans
            </span>
            <span className="flex items-center gap-1.5">
              <Check size={15} className="text-[#42D99A]" />
              10-day free trial
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <article
                key={plan.name}
                className={`relative flex min-w-0 flex-col rounded-[22px] bg-white p-6 sm:p-7 ${
                  plan.popular
                    ? "border-[3px] border-[#FFC43D] shadow-[0_15px_45px_rgba(0,0,0,0.18)] lg:-translate-y-2"
                    : "border border-white/10"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC43D] px-5 py-2 text-[11px] font-extrabold text-[#0B1738] shadow-sm">
                    MOST POPULAR
                  </div>
                )}

                {/* Plan identity */}
                <div className="flex min-h-[190px] items-center gap-5">
                  <ProductBox
                    name={plan.name}
                    color={plan.color}
                    sideColor={plan.sideColor}
                    devices={plan.devices}
                    popular={plan.popular}
                  />

                  <div className="min-w-0">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#0757FF]">
                      <Icon size={19} />
                    </div>

                    <h3 className="text-[21px] font-extrabold leading-tight tracking-[-0.6px] text-[#0B1738]">
                      {plan.name}
                    </h3>

                    <p className="mt-2 text-[12px] leading-5 text-[#64718A]">
                      {plan.subtitle}
                    </p>

                    <p className="mt-3 text-[12px] font-bold text-[#354563]">
                      {plan.devices}
                    </p>

                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-[#8995A9]">
                      {plan.duration}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-7 border-t border-[#E7ECF4] pt-6">
                  <p className="text-[23px] font-extrabold tracking-[-0.6px] text-[#0B1738] sm:text-[25px]">
                    {plan.price}
                  </p>

                  <p className="mt-1 text-[11px] font-medium text-[#8490A5]">
                    {plan.priceDescription}
                  </p>

                  <Link
                    href={plan.name === "Business" ? "/contact" : "/#pricing"}
                    className={`mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-4 text-[13px] font-extrabold transition duration-200 hover:-translate-y-0.5 ${
                      plan.popular
                        ? "bg-[#0757FF] text-white hover:bg-[#0049DC]"
                        : "bg-[#EAF0FF] text-[#0757FF] hover:bg-[#DDE7FF]"
                    }`}
                  >
                    {plan.name === "Business"
                      ? "Get a business quote"
                      : "Explore free trial"}
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Features */}
                <div className="mt-6 border-t border-[#E7ECF4] pt-6">
                  <p className="mb-5 text-[10px] font-extrabold tracking-[1.1px] text-[#8995A9]">
                    WHAT&apos;S INCLUDED
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[13px] leading-5 text-[#263957]"
                      >
                        <Check
                          size={17}
                          strokeWidth={2.7}
                          className="mt-0.5 shrink-0 text-[#00A66A]"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-7">
                  <div className="flex items-center gap-2 border-t border-[#E7ECF4] pt-5 text-[10px] font-medium text-[#8490A5]">
                    <Star
                      size={13}
                      className="shrink-0 text-[#E5A91E]"
                      fill="currentColor"
                    />
                    Product plan details subject to final confirmation.
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pricing note */}
        <p className="mx-auto mt-8 max-w-[800px] text-center text-[11px] leading-6 text-[#AAB8D1]">
          Pricing, discounts and licensing terms will be published after
          confirmation. Purchases and licence activation are handled through the
          desktop product workflow.
        </p>
      </div>
    </section>
  );
}
