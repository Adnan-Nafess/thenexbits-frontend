const badges = [
  {
    name: "AV-TEST",
    detail: "Independent security testing",
    logo: "/logos/av-test.jpg",
  },
  {
    name: "AV-Comparatives",
    detail: "Security product testing",
    logo: "/logos/av-comparatives.png",
  },
  {
    name: "Virus Bulletin",
    detail: "VB100 testing programme",
    logo: "/logos/virus-bulletin.png",
  },
  {
    name: "AMTSO",
    detail: "Anti-malware testing standards",
    logo: "/logos/amtso.svg",
  },
];

export default function TrustBadges() {
  return (
    <section className="border-b border-[#D9E0EC] bg-white">
      <div className="mx-auto grid min-h-[110px] max-w-[1136px] grid-cols-1 items-center gap-5 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-8 lg:py-0">
        {badges.map((badge) => (
          <div key={badge.name} className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-[58px] w-[76px] shrink-0 items-center justify-center rounded-xl bg-white p-2">
              <img
                src={badge.logo}
                alt={`${badge.name} logo`}
                className="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>

            <div className="min-w-0">
              <h3 className="text-[13px] font-extrabold leading-5 text-[#101B38]">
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
