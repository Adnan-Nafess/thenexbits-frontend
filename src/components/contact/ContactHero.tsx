import { Mail, MessageCircle, ShieldCheck } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#f2f7ff]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-[1150px] px-5 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-blue-700">
          <ShieldCheck size={15} />
          CONTACT THE NEXBIT
        </span>

        <h1 className="mx-auto mt-7 max-w-[750px] text-[38px] font-extrabold leading-[1.15] tracking-[-1.6px] text-[#101b38] sm:text-5xl lg:text-[56px]">
          We would like to hear from you.
        </h1>

        <p className="mx-auto mt-6 max-w-[650px] text-[14px] leading-[1.9] text-slate-600 sm:text-base">
          Have a question about The Nexbit, its product information or website
          resources? Send us a message using the contact form below.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700">
            <Mail size={16} className="text-blue-600" />
            General enquiries
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700">
            <MessageCircle size={16} className="text-blue-600" />
            Product questions
          </div>
        </div>
      </div>
    </section>
  );
}
