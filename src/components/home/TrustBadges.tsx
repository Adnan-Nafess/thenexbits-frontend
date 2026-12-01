const badges = [
  {
    name: "AV-TEST Certified",
    detail: "[RESULT · MONTH YEAR]",
  },
  {
    name: "AV-Comparatives",
    detail: "Approved · [YEAR]",
  },
  {
    name: "VB100 Certified",
    detail: "[MONTH YEAR]",
  },
  {
    name: "ISO/IEC 27001",
    detail: "[CERTIFICATE NO.]",
  },
];

export default function TrustBadges() {
  return (
    <section className="border-b border-[#D9E0EC] bg-white">
      <div className="mx-auto grid min-h-[105px] max-w-[1136px] grid-cols-1 items-center gap-5 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-8 lg:py-0">
        {badges.map((badge) => (
          <div key={badge.name} className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#B9C8E2] text-[9px] font-extrabold text-[#64748B]">
              BADGE
            </div>

            <div className="min-w-0">
              <h3 className="whitespace-nowrap text-[13px] font-extrabold leading-5 text-[#101B38]">
                {badge.name}
              </h3>

              <p className="mt-0.5 text-[11px] leading-4 text-[#53617B]">
                {badge.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
