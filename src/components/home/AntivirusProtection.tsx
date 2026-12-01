const scanItems = [
  {
    name: "invoice_march.pdf.exe",
    status: "Quarantined",
    color: "text-[#FF6868]",
  },
  {
    name: "chrome_setup.exe",
    status: "Safe",
    color: "text-[#43DCA9]",
  },
  {
    name: "USB drive (E:) · 412 files",
    status: "Clean",
    color: "text-[#43DCA9]",
  },
  {
    name: "free-movie-download.site",
    status: "Blocked",
    color: "text-[#FF6868]",
  },
];

const benefits = [
  "Cloud lookups send a file's fingerprint, never the file",
  "USB drives scanned when connected",
  "Local signatures can support offline protection",
];

export default function AntivirusProtection() {
  return (
    <section className="bg-white py-[65px] sm:py-[82px]">
      <div className="mx-auto grid max-w-[1136px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[55px]">
        {/* Activity dashboard */}
        <div className="rounded-[23px] bg-[#EAF0FF] p-5 sm:p-8">
          <div className="rounded-[14px] bg-[#0B1425] px-5 py-5 text-white shadow-[0_14px_30px_rgba(11,20,37,0.12)] sm:px-[18px] sm:py-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#AEBBD2]">
                Live protection · example
              </span>
              <span className="h-2 w-2 rounded-full bg-[#43DCA9]" />
            </div>

            {scanItems.map((item, index) => (
              <div
                key={item.name}
                className={`flex min-h-[49px] items-center justify-between gap-3 border-b border-[#26334A] py-3 last:border-b-0 ${
                  index === 0 ? "mt-1" : ""
                }`}
              >
                <span className="min-w-0 break-all text-[12px] font-medium text-[#E4EAF5] sm:text-[13px]">
                  {item.name}
                </span>

                <span
                  className={`shrink-0 text-[12px] font-extrabold ${item.color}`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-3 px-1 text-[10px] leading-5 text-[#53617D]">
            Illustrative activity interface. Sample filenames and statuses are
            not live scan results.
          </p>
        </div>

        {/* Text content */}
        <div className="max-w-[510px]">
          <span className="text-[11px] font-extrabold tracking-[1.7px] text-[#075CFF]">
            ANTIVIRUS &amp; WEB PROTECTION
          </span>

          <h2 className="mt-4 text-[31px] font-extrabold leading-[1.13] tracking-[-1.1px] text-[#0B1735] sm:text-[36px]">
            Every file, download and website, checked in real time
          </h2>

          <p className="mt-4 text-[15px] leading-[1.6] text-[#354463]">
            Explore the antivirus and web protection capabilities described for
            Wings AV. The product is intended to help users review files,
            downloads and websites as part of their desktop security experience.
          </p>

          <ul className="mt-5 space-y-[11px]">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-[10px] text-[13px] leading-[1.55] text-[#14203B]"
              >
                <span className="mt-[1px] text-[16px] font-extrabold leading-4 text-[#00A66A]">
                  ✓
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[11px] leading-5 text-[#68758D]">
            Feature availability and behavior must be verified against the
            approved Wings AV release before these capabilities are presented as
            confirmed product functionality.
          </p>
        </div>
      </div>
    </section>
  );
}
