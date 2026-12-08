"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { CheckCircle2, Download, LoaderCircle, ShieldCheck } from "lucide-react";

import {
  submitTrialRequest,
  type TrialRequestPayload,
  type TrialRequestResult,
} from "@/services/contact.service";

const initialState: TrialRequestPayload = {
  fullName: "",
  email: "",
  phone: "",
  osPlatform: "WINDOWS",
  planSlug: "total-security",
};

const subscribeNoop = () => () => {};

function getUrlPlanSlug(): string {
  const plan = new URLSearchParams(window.location.search).get("plan");
  return plan === "antivirus" || plan === "total-security"
    ? plan
    : "total-security";
}

export default function TrialRequestForm() {
  const urlPlanSlug = useSyncExternalStore(
    subscribeNoop,
    getUrlPlanSlug,
    () => "total-security",
  );
  const [selectedPlanSlug, setSelectedPlanSlug] = useState<string | null>(null);
  const activePlanSlug = selectedPlanSlug ?? urlPlanSlug;
  const [form, setForm] = useState<TrialRequestPayload>(initialState);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState<TrialRequestResult | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus(null);
    setResultData(null);

    try {
      const response = await submitTrialRequest({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: (form.phone ?? "").trim(),
        osPlatform: form.osPlatform,
        planSlug: activePlanSlug,
      });

      setStatus({ type: "success", message: response.message });
      setResultData(response.data);
      setForm(initialState);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to submit your free trial request right now.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#101b38] outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50";

  return (
    <div className="mt-7 rounded-2xl border border-blue-100 bg-[#f7faff] p-5 sm:p-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
        <ShieldCheck size={16} />
        Start your 10-day free trial
      </div>

      <p className="mt-2 text-xs leading-6 text-slate-600">
        Register your free 10-day trial below to receive installer details and
        trial activation support.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="trial-fullName"
              className="text-xs font-bold text-[#101b38]"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="trial-fullName"
              type="text"
              placeholder="Enter your name"
              value={form.fullName}
              onChange={(e) =>
                setForm((c) => ({ ...c, fullName: e.target.value }))
              }
              className={inputClass}
              minLength={2}
              maxLength={100}
              required
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="trial-email"
              className="text-xs font-bold text-[#101b38]"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="trial-email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))}
              className={inputClass}
              maxLength={150}
              required
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="trial-plan"
              className="text-xs font-bold text-[#101b38]"
            >
              Plan Edition
            </label>
            <select
              id="trial-plan"
              value={activePlanSlug}
              onChange={(e) => setSelectedPlanSlug(e.target.value)}
              className={inputClass}
              disabled={loading}
            >
              <option value="total-security">Total Security (Up to 5 PCs)</option>
              <option value="antivirus">Antivirus (1 PC)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="trial-os"
              className="text-xs font-bold text-[#101b38]"
            >
              Platform
            </label>
            <select
              id="trial-os"
              value={form.osPlatform}
              onChange={(e) =>
                setForm((c) => ({
                  ...c,
                  osPlatform: e.target.value as TrialRequestPayload["osPlatform"],
                }))
              }
              className={inputClass}
              disabled={loading}
            >
              <option value="WINDOWS">Windows 10 / 11 (64-bit)</option>
              <option value="MACOS">macOS</option>
              <option value="LINUX">Linux</option>
            </select>
          </div>
        </div>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-xl p-3.5 text-xs leading-5 ${
              status.type === "success"
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-700"
            }`}
          >
            {status.type === "success" && (
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            )}
            <div>
              <p className="font-semibold">{status.message}</p>
              {resultData?.latestRelease?.downloadUrl && (
                <a
                  href={resultData.latestRelease.downloadUrl}
                  download
                  className="mt-2 inline-flex items-center gap-1.5 font-bold text-blue-700 underline"
                >
                  <Download size={14} />
                  Download v{resultData.latestRelease.version}
                </a>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#075cff] px-6 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {loading ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Submitting...
            </>
          ) : (
            "Request 10-Day Free Trial"
          )}
        </button>
      </form>
    </div>
  );
}
