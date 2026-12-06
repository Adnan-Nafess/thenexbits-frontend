import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

const productLinks = [
  { label: "Product Overview", href: "/products" },
  { label: "Features", href: "/features" },
  { label: "Plans & Pricing", href: "/pricing" },
];

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Explore The Nexbit", href: "/products" },
  { label: "Security Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Downloads", href: "/download-installer" },
  { label: "Resources", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "End User License Agreement", href: "/eula" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Download Disclaimer", href: "/download-disclaimer" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#08132E] text-white">
      <div className="mx-auto max-w-[1136px] px-5 pb-8 pt-14 sm:px-8 lg:pt-16">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          {/* Brand */}
          <div className="max-w-[320px]">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="The Nexbit home"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0757FF]">
                <ShieldCheck size={26} strokeWidth={2.2} />
              </span>

              <span className="text-[21px] font-extrabold tracking-[-0.7px]">
                THE NEXBIT
              </span>
            </Link>

            <p className="mt-5 text-[13px] leading-[1.8] text-[#AAB8D1]">
              Discover desktop security, explore product information, and learn
              more about digital safety with The Nexbit.
            </p>

            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold text-[#8EAEFF] transition hover:text-white"
            >
              Explore The Nexbit
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="mb-5 text-[13px] font-extrabold text-white">
              Products & Features
            </h3>

            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[12px] text-[#AAB8D1] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="mb-5 text-[13px] font-extrabold text-white">
              Explore
            </h3>

            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[12px] text-[#AAB8D1] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="mb-5 text-[13px] font-extrabold text-white">
              Legal
            </h3>

            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12px] text-[#AAB8D1] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[#8493AE]">
            © 2026 The Nexbit. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-[11px] text-[#AAB8D1] transition hover:text-white"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </footer>
  );
}
