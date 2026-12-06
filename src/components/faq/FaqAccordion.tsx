"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import type { FaqItem } from "@/services/faq.service";

type Props = {
  items: FaqItem[];
};

export default function FaqAccordion({ items }: Props) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = activeId === item.id;
        const answerId = `faq-answer-${item.id}`;

        return (
          <article
            key={item.id}
            className={`overflow-hidden rounded-[14px] border bg-white transition-colors ${
              isOpen ? "border-[#BFD0F4]" : "border-[#E1E7F0]"
            }`}
          >
            <h2>
              <button
                type="button"
                onClick={() => setActiveId(isOpen ? null : item.id)}
                aria-controls={answerId}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
              >
                <span className="text-sm font-bold leading-6 text-[#0B1738] sm:text-[15px]">
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isOpen
                      ? "bg-[#0757FF] text-white"
                      : "bg-[#F0F4FB] text-[#40516F]"
                  }`}
                >
                  <ChevronDown
                    size={17}
                    className={`transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
            </h2>
            {isOpen && (
              <div id={answerId} className="px-5 pb-5 sm:px-6">
                <p className="border-t border-[#EDF0F5] pt-4 text-[13px] leading-[1.8] text-[#53627D] sm:text-sm">
                  {item.answer}
                </p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
