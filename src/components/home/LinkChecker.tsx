"use client";

import { useState, type FormEvent } from "react";

import type { HomeContent } from "@/services/home.service";
import {
  checkUrlSafety,
  type LinkCheckResult,
} from "@/services/linkChecker.service";

export default function LinkChecker({
  content,
}: {
  content: HomeContent["linkChecker"];
}) {
  const [url, setUrl] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<LinkCheckResult | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (checking) return;

    setChecking(true);
    try {
      const outcome = await checkUrlSafety(url);
      setResult(outcome);
    } catch (error) {
      setResult({
        status: "suspicious",
        message:
          error instanceof Error
            ? error.message
            : "Unable to check link right now. Please try again.",
      });
    } finally {
      setChecking(false);
    }
  };

  return (
    <section className="bg-white px-5 pb-16 pt-12 sm:pb-20 sm:pt-[72px]">
      <div className="mx-auto max-w-[1136px]">
        <div className="grid items-center gap-8 rounded-[22px] bg-[#eaf0ff] px-7 py-9 md:grid-cols-[1fr_1.08fr] md:gap-10 md:px-10 md:py-10">
          {/* Left content */}
          <div>
            <span className="mb-3 block text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#075cff]">
              {content.eyebrow}
            </span>

            <h2 className="text-[26px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0b1735] sm:text-[29px]">
              {content.title}
            </h2>

            <p className="mt-3 max-w-[490px] text-[15px] leading-[23px] text-[#34415f]">
              {content.description}
            </p>
          </div>

          {/* Right input */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <label htmlFor="link-checker-url" className="sr-only">
                Enter website link
              </label>

              <input
                id="link-checker-url"
                type="text"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  setResult(null);
                }}
                placeholder={content.placeholder}
                disabled={checking}
                className="h-[54px] min-w-0 flex-1 rounded-full border-2 border-[#cbd6ef] bg-white px-[17px] text-[14px] text-[#0b1735] outline-none transition focus:border-[#075cff] disabled:opacity-70"
              />

              <button
                type="submit"
                disabled={checking}
                className="h-[54px] shrink-0 rounded-full bg-[#0b1735] px-7 text-[14px] font-bold text-white transition hover:bg-[#172951] disabled:opacity-70 sm:px-6"
              >
                {checking ? "Checking..." : content.buttonLabel}
              </button>
            </form>

            {result && (
              <p
                role="status"
                className={`mt-3 text-xs font-medium leading-5 ${
                  result.status === "suspicious"
                    ? "text-[#b42318]"
                    : result.status === "safe"
                      ? "text-[#067647]"
                      : "text-[#34415f]"
                }`}
              >
                {result.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
