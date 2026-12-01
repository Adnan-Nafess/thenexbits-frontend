import Link from "next/link";
import {
  ArrowRight,
  Check,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const points = [
  "Learn to recognise unfamiliar remote-access requests",
  "Understand why unknown connection IDs deserve caution",
  "Explore ways to keep family members informed about online scams",
];

export default function ScamProtection() {
  return (
    <section className="bg-white py-[58px] sm:py-[68px]">
      <div className="mx-auto grid max-w-[1136px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-[68px]">
        {/* Text content */}
        <div className="max-w-[510px]">
          <span className="text-[11px] font-extrabold tracking-[1.8px] text-[#E64218]">
            ONLY IN THE NEXBIT
          </span>

          <h2 className="mt-4 text-[31px] font-extrabold leading-[1.12] tracking-[-1.15px] text-[#0B1735] sm:text-[36px]">
            That &quot;Microsoft support&quot; call
            <br className="hidden xl:block" /> can&apos;t get into your PC
          </h2>

          <p className="mt-4 text-[15px] leading-[1.55] text-[#354463]">
            Scammers may ask you to install remote-access applications such as
            AnyDesk or TeamViewer. Understand the risks before allowing an
            unfamiliar person to access your computer.
          </p>

          <ul className="mt-5 space-y-[9px]">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-[10px] text-[13px] leading-[1.55] text-[#14203B]"
              >
                <Check
                  size={15}
                  strokeWidth={3.2}
                  className="mt-[2px] shrink-0 text-[#00A66A]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/features"
            className="mt-4 inline-flex items-center gap-1 text-[14px] font-bold text-[#075CFF] underline underline-offset-2 hover:text-blue-800"
          >
            How scam protection works
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Illustrative remote-session interface */}
        <div className="relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-[23px] bg-[#FFF0E9] p-5 sm:min-h-[295px] sm:p-8">
          <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#FFE5D9]" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#FFE5D9]" />

          <div className="relative z-10 w-full max-w-[510px]">
            {/* Main notification */}
            <div className="rounded-[14px] bg-white px-5 py-5 shadow-[0_12px_28px_rgba(67,38,25,0.09)] sm:px-[18px] sm:py-[18px]">
              <div className="flex items-start gap-3">
                <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] bg-[#FFE9DF] text-[#E94720]">
                  <Monitor size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#E34B22]">
                    ILLUSTRATIVE PREVIEW
                  </span>

                  <h3 className="mt-1 text-[15px] font-extrabold leading-5 text-[#101B38]">
                    Someone tried to control this PC
                  </h3>

                  <p className="mt-2 text-[12px] leading-[1.6] text-[#394766]">
                    An unfamiliar remote-access connection request is shown here
                    as an example of a security alert.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#0B1735] px-4 py-[9px] text-[10px] font-bold text-white">
                  Keep blocked
                </span>

                <span className="rounded-full border border-[#D6DCE7] bg-white px-4 py-[9px] text-[10px] font-bold text-[#17233D]">
                  Review request
                </span>
              </div>
            </div>

            {/* Family notification */}
            <div className="ml-auto mt-3 flex w-[91%] items-center gap-3 rounded-[14px] bg-white px-4 py-3.5 shadow-[0_8px_20px_rgba(67,38,25,0.06)] sm:w-[91%]">
              <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#FFF0E9] text-[#E34B22]">
                <Smartphone size={17} />
              </div>

              <p className="text-[11px] leading-5 text-[#394766]">
                Example notification for a family member
              </p>

              <ShieldCheck
                size={17}
                className="ml-auto shrink-0 text-[#00A66A]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
