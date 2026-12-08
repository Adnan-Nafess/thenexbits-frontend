import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileCheck2,
  Info,
  MonitorDown,
} from "lucide-react";

import type { DownloadContent } from "@/services/download.service";
import TrialRequestForm from "./TrialRequestForm";

type Props = {
  content: DownloadContent;
};

export default function DownloadSections({ content }: Props) {
  const hasBackendApi = Boolean(process.env.NEXT_PUBLIC_API_BASE_URL);

  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_15px_55px_rgba(15,45,100,0.06)] sm:p-9">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MonitorDown size={25} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Desktop application
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#101b38]">
                  Approved release
                </h2>
              </div>
            </div>

            {content.release ? (
              <>
                <dl className="mt-7 grid grid-cols-2 gap-4 text-sm">
                  {[
                    ["Version", content.release.version],
                    ["Release date", content.release.releaseDate],
                    ["File size", content.release.fileSize],
                    ["Operating system", content.release.operatingSystem],
                    ["File name", content.release.fileName],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs font-semibold text-slate-500">
                        {label}
                      </dt>
                      <dd className="mt-1 break-words font-bold text-slate-800">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {hasBackendApi ? (
                  <a
                    href={content.release.downloadUrl}
                    download
                    className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#075cff] px-6 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    Download installer
                    <Download size={17} />
                  </a>
                ) : (
                  <Link
                    href="/"
                    className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#075cff] px-6 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    Download installer
                    <Download size={17} />
                  </Link>
                )}

                <div className="mt-5 flex items-start gap-2 text-xs leading-6 text-slate-500">
                  <FileCheck2 size={16} className="mt-1 shrink-0 text-blue-600" />
                  <span>
                    SHA-256: <code className="break-all">{content.release.sha256}</code>
                  </span>
                </div>
              </>
            ) : (
              <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <Info size={20} className="mt-0.5 shrink-0 text-amber-700" />
                  <div>
                    <h3 className="font-bold text-amber-950">
                      No approved installer is available yet
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-amber-900">
                      Release version, file details, integrity checksum and
                      download destination will appear here after they are
                      supplied and verified. Do not download installers from
                      unofficial sources.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <TrialRequestForm />
          </article>

          <article className="rounded-3xl bg-[#f2f7ff] p-7 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600">
              <FileCheck2 size={24} />
            </div>
            <h2 className="mt-5 text-xl font-extrabold text-[#101b38]">
              {content.requirements.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {content.requirements.description}
            </p>
            {content.requirements.items.length > 0 && (
              <ul className="mt-5 space-y-3">
                {content.requirements.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-700">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-blue-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </article>
        </div>
      </section>

      <section className="bg-[#f6f9ff] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold text-[#101b38]">
              {content.installation.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {content.installation.description}
            </p>
            <ol className="mt-6 space-y-4">
              {content.installation.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-blue-700">
                    {index + 1}
                  </span>
                  <span className="pt-0.5 text-sm leading-6 text-slate-600">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
            <Link
              href="/how-it-works"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
            >
              Read the full setup guide
              <ArrowRight size={17} />
            </Link>
          </article>

          <div className="space-y-5">
            <article className="rounded-3xl border border-blue-100 bg-blue-50 p-7 sm:p-9">
              <h2 className="text-xl font-extrabold text-[#101b38]">
                {content.trial.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {content.trial.description}
              </p>
              <p className="mt-4 rounded-xl bg-white/80 p-4 text-xs leading-6 text-slate-600">
                {content.trial.note}
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
              <h2 className="text-lg font-extrabold text-[#101b38]">
                {content.troubleshooting.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {content.troubleshooting.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                  >
                    <Info
                      size={16}
                      className="mt-1 shrink-0 text-blue-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/support"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                Visit Support
                <ArrowRight size={17} />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
