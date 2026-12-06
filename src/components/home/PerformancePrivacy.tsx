import { Check } from "lucide-react";

import type { HomeContent } from "@/services/home.service";

export default function PerformancePrivacy({
  content,
}: {
  content: HomeContent["performancePrivacy"];
}) {
  return (
    <section className="bg-white py-[65px] sm:py-[82px]">
      <div className="mx-auto grid max-w-[1136px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[58px]">
        {/* Performance dashboard */}
        <div className="rounded-[23px] bg-[#F2EDFF] p-5 sm:p-8">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {content.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex min-h-[88px] flex-col justify-center rounded-[14px] bg-white px-4 py-4 sm:min-h-[90px] sm:px-[18px]"
              >
                <strong
                  className={`text-[22px] font-extrabold leading-7 tracking-[-0.6px] sm:text-[25px] ${
                    metric.highlight
                      ? "text-[#6543E9] text-[16px] sm:text-[17px]"
                      : "text-[#101B38]"
                  }`}
                >
                  {metric.value}
                </strong>

                <span className="mt-1 text-[11px] leading-4 text-[#394766]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-3 px-1 text-[10px] text-[#53617D]">
            {content.dashboardNote}
          </p>
        </div>

        {/* Text content */}
        <div className="max-w-[520px]">
          <span className="text-[11px] font-extrabold tracking-[1.7px] text-[#6543E9]">
            {content.eyebrow}
          </span>

          <h2 className="mt-4 text-[31px] font-extrabold leading-[1.13] tracking-[-1.1px] text-[#0B1735] sm:text-[36px]">
            {content.title}
          </h2>

          <p className="mt-4 text-[15px] leading-[1.6] text-[#354463]">
            {content.description}
          </p>

          <ul className="mt-5 space-y-[11px]">
            {content.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-[10px] text-[13px] leading-[1.55] text-[#14203B]"
              >
                <Check
                  size={15}
                  strokeWidth={3.2}
                  className="mt-[2px] shrink-0 text-[#00A66A]"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[11px] leading-5 text-[#68758D]">
            {content.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
