type Feature = {
  name: string;
  icon: "shield" | "globe" | "lock" | "phone" | "eye" | "zap";
  color: string;
};

const features: Feature[] = [
  { name: "Antivirus", icon: "shield", color: "#075BFF" },
  { name: "Web shield", icon: "globe", color: "#075BFF" },
  { name: "Ransomware", icon: "lock", color: "#00A96B" },
  { name: "Anti-scam", icon: "phone", color: "#F04416" },
  { name: "Privacy", icon: "eye", color: "#7547FF" },
  { name: "PC speed-up", icon: "zap", color: "#7547FF" },
];

function FeatureIcon({
  name,
  color,
}: {
  name: Feature["icon"];
  color: string;
}) {
  const common = {
    width: 27,
    height: 27,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
        </svg>
      );

    case "lock":
      return (
        <svg {...common}>
          <rect x="3" y="10" width="18" height="11" rx="1.5" />
          <path d="M7 10V7a5 5 0 0 1 10 0v3" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <rect x="6" y="2" width="12" height="20" rx="1.5" />
          <path d="M11 18h2" />
        </svg>
      );

    case "eye":
      return (
        <svg {...common}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );

    case "zap":
      return (
        <svg {...common}>
          <path d="m13 2-3 9h7l-6 11 2-9H6l7-11Z" />
        </svg>
      );
  }
}

export default function FeatureOverview() {
  return (
    <section className="bg-white px-5 py-[76px] sm:px-8 lg:py-[80px]">
      <div className="mx-auto max-w-[1136px]">
        <div className="mb-9 text-center">
          <h2 className="text-[28px] font-extrabold leading-tight tracking-[-1.2px] text-[#0B1735] sm:text-[36px]">
            Everything your PC needs, in one app
          </h2>

          <p className="mt-4 text-[15px] leading-6 text-[#394766] sm:text-[17px]">
            One install, one licence, six layers of protection that work
            together.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="flex min-h-[118px] flex-col items-center justify-center rounded-[16px] bg-[#F3F6FB] px-3 py-5 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="mb-3 flex h-[48px] w-[48px] items-center justify-center rounded-[13px] bg-white shadow-[0_3px_10px_rgba(15,35,75,0.07)]">
                <FeatureIcon name={feature.icon} color={feature.color} />
              </div>

              <h3 className="text-center text-[13px] font-bold leading-5 text-[#0B1735]">
                {feature.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
