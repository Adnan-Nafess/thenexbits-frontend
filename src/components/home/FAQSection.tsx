"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is The Nexbit Wings AV?",
    answer:
      "Wings AV is The Nexbit's desktop security product. It is designed to provide antivirus protection, web protection, ransomware protection and additional security features for everyday users and businesses.",
  },
  {
    question: "Does Wings AV offer a free trial?",
    answer:
      "Yes. The planned Wings AV offering includes a 10-day free trial. You can explore the product before deciding which protection plan is suitable for your needs.",
  },
  {
    question: "What protection plans are available?",
    answer:
      "Wings AV offers three plan categories: Antivirus, Total Security and Business. Each plan is designed for different protection requirements and device needs.",
  },
  {
    question: "What is the difference between Antivirus and Total Security?",
    answer:
      "The Antivirus plan focuses on essential device protection. Total Security is designed to include additional protection capabilities such as anti-scam features, privacy tools and support options.",
  },
  {
    question: "Is there a plan for businesses?",
    answer:
      "Yes. The Business plan is intended for organisations that need protection across multiple PCs. Contact The Nexbit team to discuss your business requirements and licensing options.",
  },
  {
    question: "Can I purchase Wings AV directly from this website?",
    answer:
      "This website provides product information and access to the download journey. Trial activation and licensing are handled through the desktop product workflow rather than a website checkout.",
  },
  {
    question: "How can I get help with Wings AV?",
    answer:
      "For product and business enquiries, use the contact options available on The Nexbit website. Support contact details and service availability should be confirmed before publication.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F3F6FB] px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[900px]">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-[#0757FF]">
            GOT QUESTIONS?
          </p>

          <h2 className="text-[32px] font-extrabold leading-tight tracking-[-1.2px] text-[#0B1738] sm:text-[40px]">
            Frequently asked questions
          </h2>

          <p className="mx-auto mt-3 max-w-[570px] text-[14px] leading-7 text-[#53627D] sm:text-[15px]">
            Find answers to common questions about The Nexbit and Wings AV.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-[14px] border bg-white transition-colors duration-200 ${
                  isOpen ? "border-[#BFD0F4]" : "border-[#E1E7F0]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-[14px] font-bold leading-6 text-[#0B1738] sm:text-[15px]">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-[#0757FF] text-white"
                        : "bg-[#F0F4FB] text-[#40516F]"
                    }`}
                  >
                    <ChevronDown
                      size={17}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6">
                    <div className="border-t border-[#EDF0F5] pt-4">
                      <p className="max-w-[760px] text-[13px] leading-[1.8] text-[#53627D] sm:text-[14px]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact link */}
        <div className="mt-8 text-center">
          <p className="text-[13px] text-[#64718A]">Still have questions?</p>

          <a
            href="/contact"
            className="mt-2 inline-flex items-center gap-2 text-[13px] font-bold text-[#0757FF] hover:underline"
          >
            Contact The Nexbit team
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
