import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Globe,
  LockKeyhole,
  Clock3,
} from "lucide-react";

const guides = [
  {
    category: "ONLINE SAFETY",
    title: "How to recognise a phishing website",
    description:
      "Learn how to identify suspicious links, fake websites and common warning signs before sharing personal information.",
    readTime: "5 min read",
    icon: Globe,
    iconColor: "text-[#0757FF]",
    iconBg: "bg-[#E7EEFF]",
    number: "01",
  },
  {
    category: "SCAM PROTECTION",
    title: "How to stay safe from remote-access scams",
    description:
      "Understand how remote-access scams work and what to do when someone unexpectedly asks to access your computer.",
    readTime: "6 min read",
    icon: ShieldCheck,
    iconColor: "text-[#079568]",
    iconBg: "bg-[#E2F7ED]",
    number: "02",
  },
  {
    category: "DEVICE SECURITY",
    title: "Simple ways to improve your PC security",
    description:
      "Explore practical security habits that can help protect your computer, files and everyday digital activities.",
    readTime: "4 min read",
    icon: LockKeyhole,
    iconColor: "text-[#D97728]",
    iconBg: "bg-[#FFF0E3]",
    number: "03",
  },
];

export default function GuidesSection() {
  return (
    <section
      id="guides"
      className="w-full bg-white px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1136px]">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-[650px]">
            <p className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-[#0757FF]">
              THE NEXBIT · LEARNING CENTRE
            </p>

            <h2 className="text-[31px] font-extrabold leading-tight tracking-[-1.2px] text-[#0B1738] sm:text-[38px]">
              Stay safe online with practical guides
            </h2>

            <p className="mt-3 max-w-[580px] text-[14px] leading-7 text-[#53627D] sm:text-[15px]">
              Explore useful information about online safety, scam awareness and
              protecting your devices.
            </p>
          </div>

          <Link
            href="/#guides"
            className="inline-flex shrink-0 items-center gap-2 text-[13px] font-bold text-[#0757FF] transition hover:gap-3"
          >
            Explore all guides
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Guide cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;

            return (
              <article
                key={guide.number}
                className="group flex min-h-[330px] flex-col overflow-hidden rounded-[18px] border border-[#E1E7F0] bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(15,35,75,0.08)]"
              >
                {/* Visual area */}
                <div className="relative flex h-[145px] items-center justify-center overflow-hidden bg-[#F2F5FC]">
                  <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full bg-[#E1E9FF]" />
                  <div className="absolute -bottom-16 -left-8 h-36 w-36 rounded-full bg-[#E5ECFA]" />

                  <div className="relative flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-white shadow-[0_8px_25px_rgba(20,45,90,0.10)]">
                    <div
                      className={`flex h-[54px] w-[54px] items-center justify-center rounded-[16px] ${guide.iconBg}`}
                    >
                      <Icon
                        size={27}
                        strokeWidth={1.9}
                        className={guide.iconColor}
                      />
                    </div>
                  </div>

                  <span className="absolute bottom-4 right-5 text-[35px] font-extrabold tracking-[-2px] text-[#D5DFF2]">
                    {guide.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-extrabold tracking-[1.2px] text-[#0757FF]">
                    {guide.category}
                  </p>

                  <h3 className="mt-3 text-[18px] font-extrabold leading-[1.35] tracking-[-0.4px] text-[#0B1738]">
                    {guide.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-[1.75] text-[#64718A]">
                    {guide.description}
                  </p>

                  <div className="mt-auto mt-5 flex items-center justify-between border-t border-[#EDF0F5] pt-5">
                    <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#8490A5]">
                      <Clock3 size={13} />
                      {guide.readTime}
                    </span>

                    <Link
                      href="/#guides"
                      className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0757FF] transition group-hover:gap-2.5"
                    >
                      Read guide
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom note */}
        <p className="mt-6 text-center text-[11px] text-[#8490A5]">
          Educational information to help you make safer decisions online.
        </p>
      </div>
    </section>
  );
}
