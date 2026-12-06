import Link from "next/link";
import { ArrowRight, BookOpen, MailQuestion } from "lucide-react";

import type { SupportContent } from "@/services/support.service";

type Props = {
  content: SupportContent;
};

export default function SupportSections({ content }: Props) {
  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="grid gap-5 sm:grid-cols-2">
            {content.topics.map((topic) => (
              <Link
                key={topic.href}
                href={topic.href}
                className="group rounded-2xl border border-slate-200 p-6 transition hover:border-blue-200 hover:bg-blue-50/40 sm:p-8"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h2 className="text-lg font-bold text-[#101b38]">
                      {topic.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {topic.description}
                    </p>
                  </div>
                  <ArrowRight
                    size={19}
                    className="mt-1 shrink-0 text-blue-600 transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f2f7ff] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-[1000px] flex-col items-start gap-6 rounded-3xl border border-blue-100 bg-white p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <MailQuestion size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-extrabold text-[#101b38]">
              Still need help?
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              {content.notice}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#075cff] px-6 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Contact us
            <BookOpen size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
