import {
  ShieldCheck,
  Clock3,
  Monitor,
  Globe,
  Usb,
  LockKeyhole,
  ScanSearch,
  Gauge,
} from "lucide-react";

const statistics = [
  {
    value: "10 Days",
    label: "Free trial period",
    icon: Clock3,
  },
  {
    value: "3 Plans",
    label: "Protection plans available",
    icon: ShieldCheck,
  },
  {
    value: "Up to 5",
    label: "PCs with Total Security",
    icon: Monitor,
  },
];

const features = [
  {
    icon: ScanSearch,
    title: "Real-time protection",
    description:
      "Wings AV includes antivirus scanning and real-time protection to help identify potential threats.",
    tag: "ANTIVIRUS",
    iconBg: "bg-[#E4EDFF]",
    iconColor: "text-[#075CFF]",
  },
  {
    icon: Globe,
    title: "Safer browsing",
    description:
      "Web protection helps protect your browsing experience against potentially unsafe websites.",
    tag: "WEB PROTECTION",
    iconBg: "bg-[#E1F7EE]",
    iconColor: "text-[#079568]",
  },
  {
    icon: Usb,
    title: "USB protection",
    description:
      "USB protection and disk scanning help check removable storage and files for potential threats.",
    tag: "DEVICE PROTECTION",
    iconBg: "bg-[#FFF0E3]",
    iconColor: "text-[#E77A25]",
  },
];

const additionalFeatures = [
  {
    icon: LockKeyhole,
    label: "Privacy protection",
  },
  {
    icon: Gauge,
    label: "Performance optimization",
  },
  {
    icon: ShieldCheck,
    label: "Anti-Scam protection",
  },
];

export default function SocialProofSection() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1136px]">
        {/* Heading */}
        <div className="mb-9 text-center">
          <p className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-[#075CFF]">
            THE NEXBIT · WINGS AV
          </p>

          <h2 className="text-[30px] font-extrabold leading-tight tracking-[-1.2px] text-[#0B1738] sm:text-[36px] lg:text-[38px]">
            Built for everyday digital protection
          </h2>

          <p className="mx-auto mt-3 max-w-[620px] text-[14px] leading-7 text-[#53627D] sm:text-[16px]">
            Explore Wings AV protection options and the security capabilities
            designed for home users and businesses.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex min-h-[140px] flex-col items-center justify-center rounded-[18px] bg-[#F3F6FB] px-4 py-6 text-center"
              >
                <Icon
                  size={22}
                  strokeWidth={2}
                  className="mb-2 text-[#075CFF]"
                />

                <p className="m-0 text-[32px] font-extrabold leading-tight tracking-[-1px] text-[#075CFF] sm:text-[36px]">
                  {item.value}
                </p>

                <p className="mt-2 text-[13px] font-medium text-[#354563]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Feature cards */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="flex min-h-[205px] flex-col rounded-[18px] border border-[#DFE5F0] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_12px_35px_rgba(15,35,75,0.07)]"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.iconBg}`}
                >
                  <Icon
                    size={22}
                    strokeWidth={2}
                    className={feature.iconColor}
                  />
                </div>

                <p className="mb-2 mt-4 text-[10px] font-extrabold tracking-[1.1px] text-[#075CFF]">
                  {feature.tag}
                </p>

                <h3 className="text-[17px] font-extrabold text-[#0B1738]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-[13px] leading-[1.7] text-[#53627D]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Additional capabilities */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-[16px] bg-[#F3F6FB] px-5 py-6">
          {additionalFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.label}
                className="flex items-center gap-2 text-[13px] font-semibold text-[#354563]"
              >
                <Icon size={17} className="text-[#075CFF]" />
                {feature.label}
              </div>
            );
          })}
        </div>

        {/* Source note */}
        <p className="mx-auto mt-5 max-w-[850px] text-center text-[11px] leading-relaxed text-[#8490A5]">
          Product capabilities are based on the project requirements and should
          be confirmed against the current released Wings AV application before
          publication.
        </p>
      </div>
    </section>
  );
}
