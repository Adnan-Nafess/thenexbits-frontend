import { ShieldCheck } from "lucide-react";

type Certification = {
  name: string;
  description: string;
  logo?: string;
  mark?: string;
  dark?: boolean;
};

type CertificationGroup = {
  title: string;
  items: Certification[];
};

const groups: CertificationGroup[] = [
  {
    title: "Independent testing organizations",
    items: [
      {
        name: "AV-TEST",
        description:
          "Independent testing of security products, including protection, performance and usability.",
        logo: "/logos/av-test.jpg",
      },
      {
        name: "AV-Comparatives",
        description:
          "Independent security product testing, including real-world protection and malware protection.",
        logo: "/logos/av-comparatives.png",
      },
      {
        name: "SE Labs",
        description:
          "Independent security testing covering protection against real-world threats.",
        logo: "/logos/se-labs.png",
      },
      {
        name: "MRG Effitas",
        description:
          "Security testing organization focused on malware and endpoint protection.",
        mark: "MRG",
      },
      {
        name: "Virus Bulletin",
        description:
          "Independent security testing and the VB100 testing programme.",
        logo: "/logos/virus-bulletin.png",
      },
      {
        name: "AVLab",
        description: "Cybersecurity research and independent malware testing.",
        logo: "/logos/avlab.svg",
      },
    ],
  },
  {
    title: "Industry programmes and technology",
    items: [
      {
        name: "Microsoft",
        description:
          "Microsoft security technologies and the Windows security ecosystem.",
        mark: "MS",
      },
      {
        name: "AMTSO",
        description:
          "Anti-Malware Testing Standards Organization, focused on transparent testing standards.",
        logo: "/logos/amtso.svg",
      },
      {
        name: "OPSWAT",
        description:
          "Cybersecurity technology and compatibility programme information.",
        logo: "/logos/opswat.svg",
        dark: true,
      },
    ],
  },
  {
    title: "Security and privacy standards",
    items: [
      {
        name: "ISO/IEC 27001",
        description:
          "An international standard for information security management systems.",
        mark: "ISO",
      },
      {
        name: "SOC 2 Type II",
        description:
          "An independent reporting framework for evaluating service organization controls.",
        mark: "SOC 2",
      },
      {
        name: "Privacy & digital security",
        description:
          "Information about privacy practices and software security measures.",
        mark: "SEC",
      },
    ],
  },
];

function CertificationCard({ item }: { item: Certification }) {
  return (
    <article className="flex min-h-[140px] gap-4 rounded-[17px] border border-[#E0E6F0] bg-white p-5 sm:p-[18px]">
      <div
        className={`flex h-[62px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl p-2 ${
          item.dark ? "bg-[#101B38]" : "bg-[#F7F9FC]"
        }`}
      >
        {item.logo ? (
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        ) : (
          <span className="text-[17px] font-black tracking-tight text-[#315B9B]">
            {item.mark}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h4 className="text-[13px] font-extrabold leading-5 text-[#101B38]">
          {item.name}
        </h4>

        <p className="mt-1.5 text-[11px] leading-[1.55] text-[#394766]">
          {item.description}
        </p>

        <span className="mt-2.5 inline-flex rounded-full bg-[#EEF3FA] px-2.5 py-1 text-[9px] font-bold leading-4 text-[#53617B]">
          Organization reference
        </span>
      </div>
    </article>
  );
}

export default function Certifications() {
  return (
    <section className="bg-[#F3F6FB] py-[68px] sm:py-[82px]">
      <div className="mx-auto max-w-[1136px] px-5 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <span className="text-[11px] font-extrabold tracking-[1.8px] text-[#075CFF]">
              SECURITY TESTING & INDUSTRY REFERENCES
            </span>

            <h2 className="mt-3 max-w-[580px] text-[32px] font-extrabold leading-[1.12] tracking-[-1.2px] text-[#0B1735] sm:text-[36px]">
              Security standards. Independent perspectives.
            </h2>
          </div>

          <p className="text-[14px] leading-[1.65] text-[#394766]">
            Explore independent testing organizations, cybersecurity programmes
            and recognized security standards. These references provide useful
            context when evaluating security products.
          </p>
        </div>

        <div className="mt-10 space-y-9">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-[15px] font-extrabold tracking-[-0.2px] text-[#101B38]">
                {group.title}
              </h3>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <CertificationCard key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-2 text-[10px] leading-[1.7] text-[#53617D]">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#7C8BA5]" />

          <p>
            Organization names and logos are displayed for informational
            reference only. Their appearance does not imply certification,
            membership, testing, partnership, endorsement or approval of The
            Nexbit. Any such claim must be supported by current, verifiable
            documentation. Logos remain the property of their respective owners.
          </p>
        </div>
      </div>
    </section>
  );
}
