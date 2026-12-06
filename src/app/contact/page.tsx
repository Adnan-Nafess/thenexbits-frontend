import type { Metadata } from "next";
import { ArrowRight, BookOpen, FileQuestion, ShieldCheck } from "lucide-react";
import Link from "next/link";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | The Nexbit",
  description:
    "Contact The Nexbit for general enquiries, product information, download guidance and website-related questions.",
};

const helpfulLinks = [
  {
    title: "Product Overview",
    description:
      "Learn about The Nexbit and explore the available product information.",
    href: "/products",
    icon: ShieldCheck,
  },
  {
    title: "Frequently Asked Questions",
    description: "Find answers to common product and website questions.",
    href: "/faq",
    icon: FileQuestion,
  },
  {
    title: "How It Works",
    description:
      "Understand the documented product installation and trial journey.",
    href: "/how-it-works",
    icon: BookOpen,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />

      <main id="main-content">
        <ContactHero />

        {/* Contact form section */}
        <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-[1150px] gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <span className="text-[11px] font-extrabold tracking-[0.2em] text-blue-600">
                SEND US A MESSAGE
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-4xl">
                How can we help you?
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                Use the contact form to share your question or enquiry. Provide
                enough detail so that your request can be understood.
              </p>

              <div className="mt-9 rounded-2xl border border-blue-100 bg-[#f4f8ff] p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                  <ShieldCheck size={23} />
                </div>

                <h3 className="mt-5 text-base font-bold text-[#101b38]">
                  Share only relevant information
                </h3>

                <p className="mt-2 text-[13px] leading-7 text-slate-600">
                  Please do not include passwords, product keys, payment
                  information or other confidential details in your enquiry.
                </p>
              </div>

              <div className="mt-9">
                <h3 className="text-sm font-bold text-[#101b38]">
                  You may also find these pages helpful
                </h3>

                <div className="mt-4 space-y-3">
                  {helpfulLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-start gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <Icon size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-[#101b38]">
                            {item.title}
                          </h4>

                          <p className="mt-1 text-xs leading-6 text-slate-500">
                            {item.description}
                          </p>
                        </div>

                        <ArrowRight
                          size={16}
                          className="mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_15px_55px_rgba(15,45,100,0.06)] sm:p-9">
              <div className="mb-8 border-b border-slate-100 pb-6">
                <h2 className="text-xl font-extrabold text-[#101b38]">
                  Contact Form
                </h2>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Complete the fields below to submit your enquiry. Required
                  fields are marked with an asterisk.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="bg-[#f2f7ff] px-5 py-14 sm:px-8">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="text-2xl font-extrabold text-[#101b38] sm:text-3xl">
              Looking for product information?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Explore The Nexbit product overview and learn more about the
              information available on this website.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#075cff] px-7 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Explore The Product
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
