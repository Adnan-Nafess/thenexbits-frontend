import {
  ScanSearch,
  ShieldCheck,
  Globe,
  ShieldAlert,
  LockKeyhole,
  Gauge,
  Usb,
  Brush,
  HardDrive,
  Bug,
} from "lucide-react";

const featureGroups = [
  {
    id: "security",
    eyebrow: "CORE SECURITY",
    title: "Security & threat protection",
    description:
      "Explore the different ways digital security tools can help identify and respond to potential threats.",
    features: [
      {
        icon: ScanSearch,
        title: "Antivirus Scanning",
        description:
          "Understand how scanning examines files and identifies suspicious or potentially harmful content.",
      },
      {
        icon: ShieldCheck,
        title: "Real-Time Protection",
        description:
          "Explore the concept of continuous monitoring for potential security threats.",
      },
      {
        icon: Bug,
        title: "Exploit Protection",
        description:
          "Learn about security techniques designed to help defend against attempts to exploit software weaknesses.",
      },
      {
        icon: Usb,
        title: "USB Protection",
        description:
          "Understand the security considerations involved when connecting removable storage devices.",
      },
    ],
  },
  {
    id: "online-safety",
    eyebrow: "ONLINE SAFETY",
    title: "Safer browsing & scam awareness",
    description:
      "Learn about suspicious websites, deceptive messages and common online risks.",
    features: [
      {
        icon: Globe,
        title: "Web Protection",
        description:
          "Discover how website safety checks and safer browsing practices help users recognise online risks.",
      },
      {
        icon: ShieldAlert,
        title: "Anti-Scam Awareness",
        description:
          "Understand common scam patterns, suspicious links and deceptive online communication.",
      },
    ],
  },
  {
    id: "privacy-performance",
    eyebrow: "PRIVACY & PERFORMANCE",
    title: "Privacy & device experience",
    description:
      "Explore the relationship between personal privacy, device maintenance and everyday performance.",
    features: [
      {
        icon: LockKeyhole,
        title: "Privacy Protection",
        description:
          "Learn about protecting personal information and understanding privacy-related risks.",
      },
      {
        icon: Gauge,
        title: "Performance Optimization",
        description:
          "Explore device maintenance concepts that can contribute to a smoother computing experience.",
      },
      {
        icon: Brush,
        title: "Browser Cleaning",
        description:
          "Understand browser data such as cached files, cookies and browsing history.",
      },
      {
        icon: HardDrive,
        title: "Disk Scanning",
        description:
          "Learn about examining storage locations for files and potential security concerns.",
      },
    ],
  },
];

export default function FeaturesGrid() {
  return (
    <section
      id="security-features"
      className="scroll-mt-24 px-6 py-20 sm:px-10 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {featureGroups.map((group, groupIndex) => (
          <div key={group.id} className={groupIndex === 0 ? "" : "mt-20"}>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.18em] text-blue-600">
                {group.eyebrow}
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {group.title}
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                {group.description}
              </p>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-blue-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon size={24} strokeWidth={1.8} />
                      </div>

                      <span className="text-xs font-semibold text-slate-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-slate-900">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
