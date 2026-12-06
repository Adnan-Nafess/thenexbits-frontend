import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, Info } from "lucide-react";

import type { LegalContent } from "@/services/legal.service";

type Props = {
  content: LegalContent;
};

const pendingOutlines: Record<
  LegalContent["slug"],
  { description: string; topics: string[] }
> = {
  "privacy-policy": {
    description:
      "The final policy depends on confirming how the website and product handle information. These are review topics, not statements about current data practices.",
    topics: [
      "Information handled by the website and desktop product",
      "Purposes, retention periods, and service providers",
      "User choices, applicable rights, and a privacy contact",
    ],
  },
  terms: {
    description:
      "The owner must confirm the terms that apply to this website and product before they can be published as binding conditions.",
    topics: [
      "Permitted use and user responsibilities",
      "Product availability, plans, payments, and cancellations if applicable",
      "Disclaimers, liability, and governing jurisdiction",
    ],
  },
  eula: {
    description:
      "The desktop product owner must approve the actual license and operational details before this agreement can be relied on.",
    topics: [
      "License scope, term, and permitted installations",
      "Activation, updates, support, and termination",
      "Warranty, liability, and governing jurisdiction",
    ],
  },
  "cookie-policy": {
    description:
      "The site owner must verify the technologies in use and applicable consent requirements before publishing a final cookie policy.",
    topics: [
      "Cookie and similar technology categories actually in use",
      "Purposes, retention, and any third-party providers",
      "Available controls and how preferences can be changed",
    ],
  },
  "download-disclaimer": {
    description:
      "Release-specific notices require a verified installer, supported systems, and owner-approved guidance. No download is offered until those details are confirmed.",
    topics: [
      "Official release source and supported system requirements",
      "Installer integrity checks and safe installation guidance",
      "Release-specific limitations and update information",
    ],
  },
};

export default function LegalPageContent({ content }: Props) {
  const pendingOutline = pendingOutlines[content.slug];

  return (
    <main id="main-content" className="bg-white">
      <section className="bg-[#f2f7ff] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1000px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
          <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <FileText size={23} />
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#101b38] sm:text-5xl">
            {content.title}
          </h1>
          {content.lastReviewed && (
            <p className="mt-3 text-sm text-slate-500">
              Last reviewed: {content.lastReviewed}
            </p>
          )}
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1000px]">
          {content.status === "pending" ? (
            <div className="space-y-6">
              <div
                role="status"
                className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8"
              >
                <Info size={22} className="mt-0.5 shrink-0 text-amber-700" />
                <div>
                  <h2 className="font-bold text-amber-950">
                    Owner-approved content is pending
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-amber-900">
                    This page is not a final policy or agreement. Its terms
                    require review and approval before publication.
                  </p>
                </div>
              </div>

              <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                  Editorial outline
                </p>
                <h2 className="mt-3 text-xl font-extrabold text-[#101b38] sm:text-2xl">
                  What this document is intended to clarify
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  {pendingOutline.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {pendingOutline.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 rounded-xl bg-[#f5f8ff] p-4 text-sm leading-6 text-slate-700"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </section>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                Contact us with a general enquiry
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="space-y-10">
              {content.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-bold text-[#101b38]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-8 text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
