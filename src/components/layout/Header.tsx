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
          Discover desktop security from The Nexbits.
          <Link
            href="/products"
            className="ml-3 underline underline-offset-2 hover:text-blue-800"
          >
            Explore the product
          </Link>
        </p>
      </div>

      {/* Utility Navigation */}
      <div className="hidden h-[36px] items-center gap-6 bg-[#0B1735] px-6 text-white lg:flex 2xl:px-9">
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
      </div>

      {/* Main Navigation */}
      <div className="border-b border-slate-200">
        <div className="flex h-[76px] items-center justify-between gap-4 px-4 sm:px-6 min-[1200px]:justify-start min-[1200px]:gap-0 min-[1200px]:px-6 2xl:h-[114px] 2xl:px-9">
          {/* Brand */}
          <Link
            href="/"
            aria-label="The Nexbits home"
            className="flex shrink-0 items-center gap-2.5 2xl:gap-4"
          >
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-[#075CFF] text-white 2xl:h-[56px] 2xl:w-[56px] 2xl:rounded-[14px]">
              <ShieldCheck
                size={27}
                strokeWidth={2.3}
                className="2xl:h-9 2xl:w-9"
              />
            </span>

            <span className="whitespace-nowrap text-[20px] font-extrabold tracking-[-0.8px] text-[#101B38] sm:text-[22px] 2xl:text-[34px] 2xl:tracking-[-1.2px]">
              THE NEXBITS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-3 min-[1200px]:ml-4 min-[1200px]:flex min-[1200px]:flex-1 2xl:ml-10 2xl:gap-6"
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
                    className="flex h-full items-center gap-1 whitespace-nowrap text-[14px] font-semibold text-[#101B38] transition hover:text-[#075CFF] 2xl:text-[18px]"
                  >
                    {dropdown.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform 2xl:h-[17px] 2xl:w-[17px] ${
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
                      className="whitespace-nowrap text-[14px] font-semibold text-[#101B38] transition hover:text-[#075CFF] 2xl:text-[18px]"
                    >
                      Product Overview
                    </Link>

                    <Link
                      href="/features"
                      onClick={closeMenus}
                      className="whitespace-nowrap text-[14px] font-semibold text-[#101B38] transition hover:text-[#075CFF] 2xl:text-[18px]"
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
              className="whitespace-nowrap text-[14px] font-semibold text-[#101B38] transition hover:text-[#075CFF] 2xl:text-[18px]"
            >
              Plans & pricing
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="ml-auto hidden shrink-0 items-center min-[1200px]:flex">
            <Link
              href="/products"
              className="inline-flex h-[50px] w-[190px] items-center justify-center rounded-full bg-[#075CFF] px-4 text-[16px] font-bold text-white transition hover:bg-blue-700 min-[1200px]:h-[44px] min-[1200px]:w-[160px] min-[1200px]:text-[14px] 2xl:h-[66px] 2xl:w-[222px] 2xl:text-[18px]"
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
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#101B38] min-[1200px]:hidden"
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
          className="absolute left-0 top-full max-h-[calc(100vh-100px)] w-full overflow-y-auto border-b border-slate-200 bg-white px-5 py-4 shadow-xl min-[1200px]:hidden"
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
