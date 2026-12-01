import { ShieldCheck } from "lucide-react";

type Certification = {
  name: string;
  description: string;
  status: string;
  logo: string;
};

type CertificationGroup = {
  title: string;
  items: Certification[];
};

const groups: CertificationGroup[] = [
  {
    title: "Independent lab tests: how well it protects",
    items: [
      { name: "AV-TEST", description: "Windows home-user test: protection, performance and usability, scored out of 18.", status: "[Result · Month Year]", logo: "/logos/av-test.svg" },
      { name: "AV-Comparatives", description: "Real-World Protection, Malware Protection and Performance tests.", status: "[Approved · Year]", logo: "/logos/av-comparatives.svg" },
      { name: "SE Labs", description: "Home anti-malware protection against live, targeted attacks.", status: "[Rating · Quarter Year]", logo: "/logos/se-labs.svg" },
      { name: "MRG Effitas", description: "360° assessment: malware, phishing and false positives.", status: "[Level 1 · Quarter Year]", logo: "/logos/mrg-effitas.svg" },
      { name: "Virus Bulletin VB100", description: "In-the-wild malware testing and detection assessment.", status: "[Certified · Month Year]", logo: "/logos/virus-bulletin.svg" },
      { name: "AVLab Cybersecurity Foundation", description: "Advanced in-the-wild malware test.", status: "[Result · Month Year]", logo: "/logos/avlab.svg" },
    ],
  },
  {
    title: "Industry programmes: how it fits into Windows and IT",
    items: [
      { name: "Microsoft Virus Initiative", description: "Member programme related to antivirus registration with Windows Security.", status: "[Member since Year]", logo: "/logos/microsoft.svg" },
      { name: "AMTSO member", description: "Anti-Malware Testing Standards Organization: fair, transparent testing.", status: "[Member since Year]", logo: "/logos/amtso.svg" },
      { name: "OPSWAT OESIS OK", description: "Compatibility programme for security and network access tools.", status: "[Gold / Platinum · Year]", logo: "/logos/opswat.svg" },
    ],
  },
  {
    title: "Company security & privacy: how we handle your data",
    items: [
      { name: "ISO/IEC 27001", description: "Audited information security management for company systems and staff.", status: "[Certificate no. · Expiry]", logo: "/logos/iso.svg" },
      { name: "SOC 2 Type II", description: "Independent audit of security controls for business customers.", status: "[Report date]", logo: "/logos/iso.svg" },
      { name: "Signed & privacy compliant", description: "Digitally signed installer and updates; applicable privacy compliance.", status: "[Confirm with counsel]", logo: "/logos/iso.svg" },
    ],
  },
];

function CertificationCard({ item }: { item: Certification }) {
  return (
    <article className="flex min-h-[132px] gap-4 rounded-[17px] border border-[#E0E6F0] bg-white p-5 sm:p-[18px]">
      <div className="flex h-[58px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-[#F7F9FC] p-2">
        <img src={item.logo} alt="" aria-hidden="true" className="max-h-full max-w-full object-contain" loading="lazy" />
      </div>
      <div className="min-w-0">
        <h4 className="text-[13px] font-extrabold leading-5 text-[#101B38]">{item.name}</h4>
        <p className="mt-1.5 text-[11px] leading-[1.55] text-[#394766]">{item.description}</p>
        <span className="mt-2.5 inline-flex max-w-full rounded-full bg-[#FFF3D7] px-2.5 py-1 text-[9px] font-extrabold leading-4 text-[#76500A]">{item.status}</span>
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
            <span className="text-[11px] font-extrabold tracking-[1.8px] text-[#075CFF]">CERTIFICATIONS &amp; INDEPENDENT TESTING</span>
            <h2 className="mt-3 max-w-[580px] text-[32px] font-extrabold leading-[1.12] tracking-[-1.2px] text-[#0B1735] sm:text-[36px]">Don&apos;t take our word for it. Take the labs&apos;.</h2>
          </div>
          <p className="text-[14px] leading-[1.65] text-[#394766]">
            Independent testing and recognised security standards can help customers evaluate security products. Any certification, membership or test result displayed for The Nexbit must be supported by current, verifiable documentation.
          </p>
        </div>
        <div className="mt-10 space-y-9">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-[15px] font-extrabold tracking-[-0.2px] text-[#101B38]">{group.title}</h3>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => <CertificationCard key={item.name} item={item} />)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-2 text-[10px] leading-[1.7] text-[#53617D]">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#7C8BA5]" />
          <p>
            The graphics shown are custom illustrative icons, not official logos, endorsements, certificates or proof of participation. Organization and programme names are referenced for informational purposes only. The Nexbit does not claim any certification, membership or test result unless supported by current, verifiable documentation. Remove any credential claim that cannot be verified.
          </p>
        </div>
      </div>
    </section>
  );
}
