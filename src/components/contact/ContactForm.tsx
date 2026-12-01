"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";

import {
  submitContactMessage,
  type ContactMessage,
} from "@/services/contact.service";

const initialState: ContactMessage = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactMessage>(initialState);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (status) {
      setStatus(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setStatus(null);
    setLoading(true);

    try {
      const payload: ContactMessage = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: (form.phone ?? "").trim(),
        subject: form.subject,
        message: form.message.trim(),
      };

      const result = await submitContactMessage(payload);

      setStatus({
        type: "success",
        message: result.message,
      });

      setForm(initialState);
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
    <form onSubmit={handleSubmit} className="space-y-6">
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
            value={form.name}
            onChange={handleChange}
            className={inputClass}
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
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            maxLength={254}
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
            value={form.phone}
            onChange={handleChange}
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
            value={form.subject}
            onChange={handleChange}
            className={`${inputClass} ${!form.subject ? "text-slate-400" : ""}`}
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
            <option value="Website Feedback">Website Feedback</option>
            <option value="General Enquiry">General Enquiry</option>
            <option value="Other">Other</option>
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
          value={form.message}
          onChange={handleChange}
          className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-[#101b38] outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
          minLength={10}
          maxLength={5000}
          required
          disabled={loading}
        />

        <p className="mt-2 text-right text-[11px] text-slate-400">
          {form.message.length}/5000 characters
        </p>
      </div>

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
              Send Message
              <Send size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
