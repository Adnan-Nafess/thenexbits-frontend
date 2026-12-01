"use client";

import { useState, type FormEvent } from "react";

export default function LinkChecker() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!url.trim()) {
      setMessage("Please enter a link first.");
      return;
    }

    setMessage(
      "Link checking will be available once the security scanning service is connected.",
    );
  };

  return (
    <section className="bg-white px-5 pb-16 pt-12 sm:pb-20 sm:pt-[72px]">
      <div className="mx-auto max-w-[1136px]">
        <div className="grid items-center gap-8 rounded-[22px] bg-[#eaf0ff] px-7 py-9 md:grid-cols-[1fr_1.08fr] md:gap-10 md:px-10 md:py-10">
          {/* Left content */}
          <div>
            <span className="mb-3 block text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#075cff]">
              Free tool
            </span>

            <h2 className="text-[26px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0b1735] sm:text-[29px]">
              Got a link you&apos;re not sure about?
            </h2>

            <p className="mt-3 max-w-[490px] text-[15px] leading-[23px] text-[#34415f]">
              Paste it here and we&apos;ll tell you if It&apos;s a known scam or
              phishing page. No download needed.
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
                type="url"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  setMessage("");
                }}
                placeholder="https://"
                className="h-[54px] min-w-0 flex-1 rounded-full border-2 border-[#cbd6ef] bg-white px-[17px] text-[14px] text-[#0b1735] outline-none transition focus:border-[#075cff]"
              />

              <button
                type="submit"
                className="h-[54px] shrink-0 rounded-full bg-[#0b1735] px-7 text-[14px] font-bold text-white transition hover:bg-[#172951] sm:px-6"
              >
                Check link
              </button>
            </form>

            {message && (
              <p
                role="status"
                className="mt-3 text-xs leading-5 text-[#34415f]"
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
