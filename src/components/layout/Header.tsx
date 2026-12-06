"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { ShieldCheck, ChevronDown, Menu, X } from "lucide-react";

const dropdowns = [
  {
    label: "Security",
    items: [
      { label: "Product Overview", href: "/products" },
      { label: "All Features", href: "/features" },
    ],
  },
  {
    label: "Scam protection",
    items: [
      { label: "Explore Features", href: "/features" },
      { label: "Product Overview", href: "/products" },
    ],
  },
  {
    label: "Performance",
    items: [
      { label: "Explore Features", href: "/features" },
      { label: "Product Overview", href: "/products" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="relative z-50 w-full bg-white">
      {/* Announcement Bar */}
      <div className="flex min-h-[48px] items-center justify-center bg-[#FFCC43] px-4 py-2 text-center text-[16px] font-bold text-[#101827] sm:text-[20px]">
        <p>
          Discover desktop security from The Nexbit.
          <Link
            href="/products"
            className="ml-3 underline underline-offset-2 hover:text-blue-800"
          >
            Explore the product
          </Link>
        </p>
      </div>

      {/* Utility Navigation */}
      <div className="hidden h-[36px] items-center justify-between bg-[#0B1735] px-6 text-white lg:flex 2xl:px-9">
        <nav aria-label="Utility navigation" className="flex items-center gap-6">
          <Link
            href="/"
            onClick={closeMenus}
            className="text-[14px] font-bold text-white"
          >
            For home
          </Link>
          <Link
            href="/products"
            onClick={closeMenus}
            className="text-[14px] font-medium text-slate-300 transition hover:text-white"
          >
            Product
          </Link>
          <Link
            href="/features"
            onClick={closeMenus}
            className="text-[14px] font-medium text-slate-300 transition hover:text-white"
          >
            Features
          </Link>
        </nav>
        <nav
          aria-label="Support navigation"
          className="flex items-center gap-6 text-[14px] font-medium text-slate-300"
        >
          <Link
            href="/support"
            onClick={closeMenus}
            className="transition hover:text-white"
          >
            Support
          </Link>
          <Link
            href="/contact"
            onClick={closeMenus}
            className="transition hover:text-white"
          >
            Contact us
          </Link>
        </nav>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-slate-200">
        <div className="flex h-[76px] items-center justify-between gap-4 px-4 sm:px-6 min-[1024px]:justify-start min-[1024px]:gap-0 min-[1024px]:px-4 min-[1200px]:px-6">
          {/* Brand */}
          <Link
            href="/"
            aria-label="The Nexbit home"
            className="flex shrink-0 items-center gap-2.5 min-[1024px]:gap-2 min-[1200px]:gap-2.5"
          >
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-[#075CFF] text-white min-[1024px]:h-[34px] min-[1024px]:w-[34px] min-[1200px]:h-[40px] min-[1200px]:w-[40px]">
              <ShieldCheck
                size={27}
                strokeWidth={2.3}
                className="min-[1024px]:h-6 min-[1024px]:w-6 min-[1200px]:h-[27px] min-[1200px]:w-[27px]"
              />
            </span>

            <span className="whitespace-nowrap text-[20px] font-extrabold tracking-[-0.8px] text-[#101B38] sm:text-[22px] min-[1024px]:text-[18px] min-[1200px]:text-[22px]">
              THE NEXBIT
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden h-full min-w-0 flex-1 items-center gap-1 min-[1024px]:ml-3 min-[1024px]:flex min-[1200px]:ml-4 min-[1200px]:gap-3"
          >
            {dropdowns.map((dropdown) => (
              <Fragment key={dropdown.label}>
                <div className="relative flex h-full items-center">
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={activeDropdown === dropdown.label}
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === dropdown.label
                          ? null
                          : dropdown.label,
                      )
                    }
                    className="flex h-full items-center gap-1 whitespace-nowrap text-[12px] font-semibold text-[#101B38] transition hover:text-[#075CFF] min-[1200px]:text-[14px]"
                  >
                    {dropdown.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        activeDropdown === dropdown.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeDropdown === dropdown.label && (
                    <div className="absolute left-0 top-[calc(100%-2px)] z-50 w-[220px] rounded-lg border border-slate-200 bg-white p-2 shadow-xl">
                      {dropdown.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMenus}
                          className="block rounded-md px-3 py-2.5 text-[15px] font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {dropdown.label === "Security" && (
                  <>
                    <Link
                      href="/products"
                      onClick={closeMenus}
                      className="whitespace-nowrap text-[12px] font-semibold text-[#101B38] transition hover:text-[#075CFF] min-[1200px]:text-[14px]"
                    >
                      Product Overview
                    </Link>

                    <Link
                      href="/features"
                      onClick={closeMenus}
                      className="whitespace-nowrap text-[12px] font-semibold text-[#101B38] transition hover:text-[#075CFF] min-[1200px]:text-[14px]"
                    >
                      Features
                    </Link>
                  </>
                )}
              </Fragment>
            ))}

            <Link
              href="/pricing"
              onClick={closeMenus}
              className="whitespace-nowrap text-[12px] font-semibold text-[#101B38] transition hover:text-[#075CFF] min-[1200px]:text-[14px]"
            >
              Plans & pricing
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="ml-auto hidden shrink-0 items-center min-[1024px]:flex">
            <Link
              href="/products"
              className="inline-flex h-[40px] w-[140px] items-center justify-center rounded-full bg-[#075CFF] px-3 text-[12px] font-bold text-white transition hover:bg-blue-700 min-[1200px]:h-[44px] min-[1200px]:w-[160px] min-[1200px]:text-[14px]"
            >
              Explore product
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#101B38] min-[1024px]:hidden"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-0 top-full max-h-[calc(100vh-100px)] w-full overflow-y-auto border-b border-slate-200 bg-white px-5 py-4 shadow-xl min-[1024px]:hidden"
        >
          <Link
            href="/"
            onClick={closeMenus}
            className="block border-b border-slate-100 py-3.5 text-sm font-bold text-[#101B38]"
          >
            For home
          </Link>

          {dropdowns.map((dropdown) => (
            <Fragment key={dropdown.label}>
              <div className="border-b border-slate-100">
                <button
                  type="button"
                  aria-expanded={activeDropdown === dropdown.label}
                  onClick={() =>
                    setActiveDropdown(
                      activeDropdown === dropdown.label ? null : dropdown.label,
                    )
                  }
                  className="flex w-full items-center justify-between py-3.5 text-sm font-semibold text-[#101B38]"
                >
                  {dropdown.label}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      activeDropdown === dropdown.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeDropdown === dropdown.label && (
                  <div className="space-y-1 pb-3 pl-3">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeMenus}
                        className="block rounded-md px-3 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {dropdown.label === "Security" && (
                <>
                  <Link
                    href="/products"
                    onClick={closeMenus}
                    className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-[#101B38]"
                  >
                    Product Overview
                  </Link>

                  <Link
                    href="/features"
                    onClick={closeMenus}
                    className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-[#101B38]"
                  >
                    Features
                  </Link>
                </>
              )}
            </Fragment>
          ))}

          <Link
            href="/pricing"
            onClick={closeMenus}
            className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-[#101B38]"
          >
            Plans & pricing
          </Link>

          <Link
            href="/support"
            onClick={closeMenus}
            className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-[#101B38]"
          >
            Support
          </Link>

          <Link
            href="/contact"
            onClick={closeMenus}
            className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-[#101B38]"
          >
            Contact us
          </Link>

          <Link
            href="/products"
            onClick={closeMenus}
            className="mt-4 flex h-11 items-center justify-center rounded-full bg-[#075CFF] text-sm font-bold text-white"
          >
            Explore product
          </Link>
        </nav>
      )}
    </header>
  );
}
