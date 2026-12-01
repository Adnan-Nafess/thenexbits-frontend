
import Link from "next/link";
import { ArrowRight, Check, ShieldAlert } from "lucide-react";

const protectedFolders = ["Documents", "Pictures", "Desktop"];

export default function RansomwareShield() {
  return (
    <section className="bg-white py-[65px] sm:py-[82px]">
      <div className="mx-auto grid max-w-[1136px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-[68px]">
        {/* Left content */}
        <div className="max-w-[510px]">
          <span className="text-[11px] font-extrabold tracking-[1.8px] text-[#075CFF]">
            RANSOMWARE SHIELD
          </span>

          <h2 className="mt-4 text-[31px] font-extrabold leading-[1.13] tracking-[-1.1px] text-[#0B1735] sm:text-[36px]">
            Your photos and documents stay yours
          </h2>

          <p className="mt-4 text-[15px] leading-[1.6] text-[#354463]">
            Ransomware can lock files and demand payment. Explore the
            ransomware protection feature area identified for Wings AV
            and learn why protecting important files matters.
          </p>

          <ul className="mt-5 space-y-[11px]">
            {[
              "Understand the importance of protecting personal folders",
              "Learn about ransomware and its impact on files",
              "Explore the folder protection capability",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-[10px] text-[13px] leading-[1.55] text-[#14203B]"
              >
                <Check
                  size={15}
                  strokeWidth={3.2}
                  className="mt-[2px] shrink-0 text-[#00A66A]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/features"
            className="mt-5 inline-flex items-center gap-1 text-[14px] font-bold text-[#075CFF] underline underline-offset-2 hover:text-blue-800"
          >
            Explore protection features
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Protected folders illustration */}
        <div className="flex min-h-[265px] items-center justify-center rounded-[23px] bg-[#E5F7EF] p-5 sm:min-h-[295px] sm:p-8">
          <div className="w-full max-w-[510px] rounded-[14px] bg-white p-5 shadow-[0_12px_30px_rgba(20,70,48,0.08)] sm:p-[18px]">
            <h3 className="text-[14px] font-extrabold text-[#101B38]">
              Protected folders
            </h3>

            <div className="mt-4 space-y-[13px]">
              {protectedFolders.map((folder) => (
                <div
                  key={folder}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-[13px] text-[#17233D]">
                    {folder}
                  </span>

                  <span className="text-[12px] font-extrabold text-[#008D58]">
                    Guarded
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-[10px] bg-[#FFF0E9] px-3 py-3">
              <ShieldAlert
                size={16}
                className="mt-[1px] shrink-0 text-[#D65A32]"
              />

              <p className="text-[11px] leading-[1.55] text-[#394766]">
                <strong className="font-extrabold text-[#17233D]">
                  Illustrative alert:
                </strong>{" "}
                An unfamiliar application attempted to modify protected files.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
