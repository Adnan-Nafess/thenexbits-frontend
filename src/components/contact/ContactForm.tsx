"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { Building2, CheckCircle2, LoaderCircle, Mail, Send } from "lucide-react";

import {
  submitBusinessQuote,
  submitContactMessage,
  type BusinessQuotePayload,
  type ContactMessage,
} from "@/services/contact.service";

type FormMode = "inquiry" | "quote";

const initialInquiryState: ContactMessage = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const initialQuoteState: BusinessQuotePayload = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  deviceCount: 10,
  message: "",
};

const subscribeNoop = () => () => {};

function getUrlFormMode(): FormMode {
  const params = new URLSearchParams(window.location.search);
  return params.get("type") === "business-quote" ||
    window.location.hash === "#business-quote"
    ? "quote"
    : "inquiry";
}

export default function ContactForm() {
  const urlMode = useSyncExternalStore<FormMode>(
    subscribeNoop,
    getUrlFormMode,
    () => "inquiry",
  );
  const [selectedMode, setSelectedMode] = useState<FormMode | null>(null);
  const mode = selectedMode ?? urlMode;
  const [inquiryForm, setInquiryForm] =
    useState<ContactMessage>(initialInquiryState);
  const [quoteForm, setQuoteForm] =
    useState<BusinessQuotePayload>(initialQuoteState);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function switchMode(nextMode: FormMode) {
    if (loading) return;
    setSelectedMode(nextMode);
    setStatus(null);
  }

  function handleInquiryChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setInquiryForm((current) => ({ ...current, [name]: value }));
    if (status) setStatus(null);
  }

  function handleQuoteChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setQuoteForm((current) => ({
      ...current,
      [name]: name === "deviceCount" ? Number(value) || 0 : value,
    }));
    if (status) setStatus(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setStatus(null);
    setLoading(true);

    try {
      if (mode === "quote") {
        const result = await submitBusinessQuote({
          companyName: quoteForm.companyName.trim(),
          contactName: quoteForm.contactName.trim(),
          email: quoteForm.email.trim(),
          phone: (quoteForm.phone ?? "").trim(),
          deviceCount: Math.max(1, Math.floor(Number(quoteForm.deviceCount) || 1)),
          message: (quoteForm.message ?? "").trim(),
        });

        setStatus({ type: "success", message: result.message });
        setQuoteForm(initialQuoteState);
      } else {
        const result = await submitContactMessage({
          name: inquiryForm.name.trim(),
          email: inquiryForm.email.trim(),
          phone: (inquiryForm.phone ?? "").trim(),
          subject: inquiryForm.subject,
          message: inquiryForm.message.trim(),
        });

        setStatus({ type: "success", message: result.message });
        setInquiryForm(initialInquiryState);
      }
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#101b38] outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50";

  const labelClass = "text-[13px] font-bold text-[#101b38]";

  return (
    <div id="business-quote" className="scroll-mt-24">
      <div
        role="tablist"
        aria-label="Enquiry type"
        className="mb-7 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "inquiry"}
          onClick={() => switchMode("inquiry")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
            mode === "inquiry"
              ? "bg-white text-[#101b38] shadow-sm"
              : "text-slate-600 hover:text-[#101b38]"
          }`}
        >
          <Mail size={16} />
          General &amp; Support
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === "quote"}
          onClick={() => switchMode("quote")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
            mode === "quote"
              ? "bg-white text-[#101b38] shadow-sm"
              : "text-slate-600 hover:text-[#101b38]"
          }`}
        >
          <Building2 size={16} />
          Business Quote
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {mode === "inquiry" ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={inquiryForm.name}
                  onChange={handleInquiryChange}
                  className={inputClass}
                  minLength={2}
                  maxLength={100}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={inquiryForm.email}
                  onChange={handleInquiryChange}
                  className={inputClass}
                  maxLength={150}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  value={inquiryForm.phone}
                  onChange={handleInquiryChange}
                  className={inputClass}
                  maxLength={30}
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject <span className="text-red-500">*</span>
                </label>

                <select
                  id="subject"
                  name="subject"
                  value={inquiryForm.subject}
                  onChange={handleInquiryChange}
                  className={`${inputClass} ${!inquiryForm.subject ? "text-slate-400" : ""}`}
                  required
                  disabled={loading}
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="Product Information">Product Information</option>
                  <option value="Download and Installation">
                    Download and Installation
                  </option>
                  <option value="Plans and Pricing">Plans and Pricing</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Website Feedback">Website Feedback</option>
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Your Message <span className="text-red-500">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us how we can help..."
                value={inquiryForm.message}
                onChange={handleInquiryChange}
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-[#101b38] outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                minLength={5}
                maxLength={3000}
                required
                disabled={loading}
              />

              <p className="mt-2 text-right text-[11px] text-slate-400">
                {inquiryForm.message.length}/3000 characters
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="companyName" className={labelClass}>
                  Company Name <span className="text-red-500">*</span>
                </label>

                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  placeholder="Enter your company name"
                  value={quoteForm.companyName}
                  onChange={handleQuoteChange}
                  className={inputClass}
                  minLength={2}
                  maxLength={150}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="contactName" className={labelClass}>
                  Contact Name <span className="text-red-500">*</span>
                </label>

                <input
                  id="contactName"
                  name="contactName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter primary contact name"
                  value={quoteForm.contactName}
                  onChange={handleQuoteChange}
                  className={inputClass}
                  minLength={2}
                  maxLength={100}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="quoteEmail" className={labelClass}>
                  Business Email <span className="text-red-500">*</span>
                </label>

                <input
                  id="quoteEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={quoteForm.email}
                  onChange={handleQuoteChange}
                  className={inputClass}
                  maxLength={150}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="quotePhone" className={labelClass}>
                  Phone Number{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>

                <input
                  id="quotePhone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter contact phone number"
                  value={quoteForm.phone}
                  onChange={handleQuoteChange}
                  className={inputClass}
                  maxLength={30}
                  disabled={loading}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="deviceCount" className={labelClass}>
                  Workstations / Devices <span className="text-red-500">*</span>
                </label>

                <input
                  id="deviceCount"
                  name="deviceCount"
                  type="number"
                  min={1}
                  max={100000}
                  value={quoteForm.deviceCount}
                  onChange={handleQuoteChange}
                  className={inputClass}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label htmlFor="quoteMessage" className={labelClass}>
                Deployment Notes{" "}
                <span className="font-normal text-slate-400">(Optional)</span>
              </label>

              <textarea
                id="quoteMessage"
                name="message"
                rows={4}
                placeholder="Share seat count, OS mix, or licensing timeline..."
                value={quoteForm.message}
                onChange={handleQuoteChange}
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-[#101b38] outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                maxLength={2000}
                disabled={loading}
              />
            </div>
          </>
        )}

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 rounded-xl p-4 text-sm leading-6 ${
              status.type === "success"
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-700"
            }`}
          >
            {status.type === "success" && (
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            )}

            <p>{status.message}</p>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[350px] text-xs leading-6 text-slate-500">
            Please avoid including passwords, payment details or other sensitive
            information in your message.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#075cff] px-7 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                {mode === "quote" ? "Request Business Quote" : "Send Message"}
                <Send size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
