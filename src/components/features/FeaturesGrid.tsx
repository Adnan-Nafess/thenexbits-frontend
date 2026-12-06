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

import type {
  FeatureIconKey,
  FeaturesContent,
} from "@/services/features.service";

const featureIcons: Record<FeatureIconKey, typeof ScanSearch> = {
  scan: ScanSearch,
  shield: ShieldCheck,
  bug: Bug,
  usb: Usb,
  globe: Globe,
  alert: ShieldAlert,
  lock: LockKeyhole,
  gauge: Gauge,
  brush: Brush,
  drive: HardDrive,
};

type Props = {
  groups: FeaturesContent["groups"];
};

export default function FeaturesGrid({ groups }: Props) {
  return (
    <section
      id="security-features"
      className="scroll-mt-24 px-6 py-20 sm:px-10 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {groups.map((group, groupIndex) => (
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
                const Icon = featureIcons[feature.icon];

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
