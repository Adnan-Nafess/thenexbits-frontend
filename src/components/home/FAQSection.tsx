"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

import type { HomeContent } from "@/services/home.service";

export default function FAQSection({
  content,
}: {
  content: HomeContent["faq"];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F3F6FB] px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[900px]">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-[#0757FF]">
            {content.eyebrow}
          </p>

          <h2 className="text-[32px] font-extrabold leading-tight tracking-[-1.2px] text-[#0B1738] sm:text-[40px]">
            {content.title}
          </h2>

          <p className="mx-auto mt-3 max-w-[570px] text-[14px] leading-7 text-[#53627D] sm:text-[15px]">
            {content.description}
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {content.items.map((faq, index) => {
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
          <p className="text-[13px] text-[#64718A]">{content.contactPrompt}</p>

          <Link
            href={content.contactHref}
            className="mt-2 inline-flex items-center gap-2 text-[13px] font-bold text-[#0757FF] hover:underline"
          >
            {content.contactLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
