import Link from "next/link";
import { ArrowDownToLine, Check, Star } from "lucide-react";

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 760 570"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="The Nexbit antivirus protection illustration"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hero-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C8D8FF" />
          <stop offset="100%" stopColor="#D8E3FF" />
        </linearGradient>

        <linearGradient id="laptop-frame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8EDF5" />
          <stop offset="100%" stopColor="#AEBBD0" />
        </linearGradient>

        <linearGradient id="laptop-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7185A4" />
          <stop offset="45%" stopColor="#344766" />
          <stop offset="100%" stopColor="#8294B0" />
        </linearGradient>

        <linearGradient id="box-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#075CFF" />
          <stop offset="100%" stopColor="#073CA9" />
        </linearGradient>

        <linearGradient id="box-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0A3DAE" />
          <stop offset="100%" stopColor="#062D85" />
        </linearGradient>

        <linearGradient id="phone-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F0F4FA" />
        </linearGradient>

        <filter id="hero-shadow" x="-30%" y="-30%" width="170%" height="180%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="12"
            floodColor="#1C315A"
            floodOpacity=".19"
          />
        </filter>

        <filter
          id="hero-card-shadow"
          x="-30%"
          y="-40%"
          width="170%"
          height="190%"
        >
          <feDropShadow
            dx="0"
            dy="9"
            stdDeviation="9"
            floodColor="#20365E"
            floodOpacity=".16"
          />
        </filter>
      </defs>

      {/* Background */}
      <rect
        x="85"
        y="45"
        width="630"
        height="465"
        rx="42"
        fill="url(#hero-panel)"
      />

      <circle cx="190" cy="190" r="36" fill="#B3C9FF" />
      <circle cx="635" cy="145" r="60" fill="#B3C9FF" />
      <circle cx="640" cy="430" r="38" fill="#B3C9FF" opacity=".7" />

      <ellipse
        cx="405"
        cy="510"
        rx="315"
        ry="22"
        fill="#7D9DD9"
        opacity=".18"
      />

      {/* Character */}
      <path
        d="M340 480 C340 385 370 315 450 315 C530 315 565 385 565 480Z"
        fill="#245FE0"
      />

      <path d="M413 327 L450 375 L487 327" fill="#FFFFFF" />
      <path d="M435 346 L450 375 L466 346" fill="#DDE8FF" />

      <path d="M425 282 H475 V345 Q450 369 425 345Z" fill="#C98460" />

      <ellipse cx="397" cy="225" rx="17" ry="25" fill="#C98460" />
      <ellipse cx="503" cy="225" rx="17" ry="25" fill="#C98460" />

      <path
        d="M405 194 Q405 153 450 153 Q495 153 495 194 L492 264 Q486 307 450 311 Q414 307 408 264Z"
        fill="#D89A72"
      />

      <path
        d="M403 208 Q389 135 450 132 Q511 135 497 208 L485 184 Q469 171 450 174 Q427 172 413 191Z"
        fill="#E2E5EA"
      />

      {/* Glasses */}
      <g fill="none" stroke="#17233D" strokeWidth="5" strokeLinecap="round">
        <circle cx="430" cy="224" r="19" />
        <circle cx="471" cy="224" r="19" />
        <path d="M449 224 H452 M411 219 L401 214 M490 219 L500 214" />
      </g>

      <g fill="#17233D">
        <circle cx="430" cy="224" r="4" />
        <circle cx="471" cy="224" r="4" />
      </g>

      <path
        d="M450 233 L444 254 Q450 260 457 254"
        fill="none"
        stroke="#B97958"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M430 276 Q450 293 470 276"
        fill="none"
        stroke="#754435"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Background shield */}
      <g filter="url(#hero-shadow)" transform="translate(300 150)">
        <path
          d="M0 18 L55 -8 L110 18 L102 95 Q91 126 55 145 Q19 126 8 95Z"
          fill="#075CFF"
        />
        <path
          d="M55 15 A38 38 0 0 1 93 53"
          fill="none"
          stroke="#83B1FF"
          strokeWidth="5"
        />
        <path
          d="M36 76 L50 91 L78 57"
          fill="none"
          stroke="white"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Laptop */}
      <g filter="url(#hero-shadow)">
        <rect
          x="250"
          y="255"
          width="330"
          height="215"
          rx="19"
          fill="url(#laptop-frame)"
          stroke="#AAB8CC"
          strokeWidth="3"
        />

        <rect x="259" y="264" width="312" height="197" rx="12" fill="#07152F" />
        <rect x="259" y="264" width="312" height="37" rx="10" fill="#0B2148" />

        <text x="279" y="287" fontSize="10" fontWeight="800" fill="#FFFFFF">
          THENEXBIT
        </text>

        <circle cx="550" cy="282" r="4" fill="#CAD8F1" />

        <text x="283" y="324" fontSize="9" fontWeight="700" fill="#B8CAE9">
          SECURITY STATUS
        </text>

        <text x="435" y="324" fontSize="9" fontWeight="700" fill="#B8CAE9">
          REAL-TIME PROTECTION
        </text>

        <rect x="280" y="334" width="126" height="91" rx="5" fill="#0B2148" />
        <rect x="420" y="334" width="130" height="91" rx="5" fill="#0B2148" />

        <text x="296" y="357" fontSize="14" fontWeight="800" fill="#42E0A0">
          Protected
        </text>

        <text x="296" y="375" fontSize="8" fill="#D5E2F5">
          Your device is secure
        </text>

        <text x="437" y="357" fontSize="14" fontWeight="800" fill="#FFFFFF">
          Active
        </text>

        <rect x="437" y="369" width="96" height="5" rx="3" fill="#00D69B" />

        <text x="437" y="389" fontSize="8" fill="#D5E2F5">
          Protection enabled
        </text>

        <text x="415" y="443" fontSize="8" textAnchor="middle" fill="#C3D2EB">
          SYSTEM HEALTH · PROTECTION ACTIVE
        </text>

        <rect
          x="292"
          y="449"
          width="246"
          height="5"
          rx="2"
          fill="#075CFF"
          opacity=".5"
        />

        {/* Laptop base */}
        <path
          d="M224 470 H607 L628 490 Q631 496 620 496 H209 Q198 496 204 490Z"
          fill="url(#laptop-base)"
          stroke="#637895"
          strokeWidth="2"
        />

        <path d="M224 470 H607" stroke="#B5C5DD" strokeWidth="3" />
        <path d="M290 470 H542 L530 482 H300Z" fill="#273B5B" />

        {Array.from({ length: 11 }).map((_, index) => (
          <path
            key={index}
            d={`M${302 + index * 21} 473 l-5 6 h13 l5 -6Z`}
            fill="#B8C9E1"
          />
        ))}

        <rect x="390" y="479" width="55" height="9" rx="2" fill="#A2B4D0" />
      </g>

      {/* Product box */}
      <g filter="url(#hero-shadow)">
        <path d="M70 335 L100 313 H240 L210 335Z" fill="#145FFF" />

        <path d="M210 335 L240 313 V498 L210 520Z" fill="url(#box-side)" />

        <rect x="70" y="335" width="140" height="185" fill="url(#box-front)" />

        <path
          d="M210 335 V520"
          stroke="#041F5F"
          strokeWidth="1.5"
          opacity=".8"
        />

        <text
          x="225"
          y="430"
          transform="rotate(-90 225 430)"
          textAnchor="middle"
          fontSize="7"
          fontWeight="900"
          letterSpacing=".5"
          fill="#B5CCFF"
        >
          THE NEXBIT
        </text>

        <text x="87" y="359" fontSize="10" fontWeight="900" fill="white">
          THENEXBIT
        </text>

        <path
          d="M140 380 L160 391 V415 Q160 435 140 447 Q120 435 120 415 V391Z"
          fill="#FFC83D"
        />

        <path
          d="M130 412 L138 421 L153 403"
          fill="none"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <text x="85" y="470" fontSize="15" fontWeight="900" fill="white">
          Total Security
        </text>

        <text x="87" y="487" fontSize="8" fill="#DCE8FF" fontWeight="700">
          2026 EDITION
        </text>

        <path d="M86 496 H194" stroke="#7DA6FF" opacity=".7" />

        <text x="87" y="510" fontSize="7" fill="white">
          5 PCs · 1 year
        </text>
      </g>

      {/* Smartphone */}
      <g filter="url(#hero-shadow)">
        <rect x="605" y="190" width="128" height="310" rx="27" fill="#101827" />

        <rect
          x="613"
          y="199"
          width="112"
          height="292"
          rx="20"
          fill="url(#phone-screen)"
        />

        <rect x="651" y="205" width="36" height="5" rx="3" fill="#AAB4C5" />

        <text
          x="669"
          y="235"
          fontSize="10"
          textAnchor="middle"
          fontWeight="700"
          fill="#4B5870"
        >
          Messages
        </text>

        <rect x="621" y="250" width="96" height="150" rx="13" fill="white" />

        <text x="630" y="271" fontSize="9" fontWeight="800" fill="#17233D">
          Thenexbit alert:
        </text>

        <text x="630" y="289" fontSize="8" fill="#34425B">
          <tspan x="630" dy="0">
            A remote-access
          </tspan>
          <tspan x="630" dy="13">
            session on your
          </tspan>
          <tspan x="630" dy="13">
            PC was blocked.
          </tspan>
          <tspan x="630" dy="13">
            Please give him
          </tspan>
          <tspan x="630" dy="13">
            a call.
          </tspan>
        </text>

        <rect x="629" y="414" width="80" height="29" rx="15" fill="#075CFF" />

        <text
          x="669"
          y="432"
          fontSize="8"
          textAnchor="middle"
          fontWeight="800"
          fill="white"
        >
          Calling him now
        </text>
      </g>

      {/* Security notification */}
      <g filter="url(#hero-card-shadow)">
        <rect x="30" y="82" width="290" height="78" rx="17" fill="white" />

        <rect x="46" y="100" width="42" height="42" rx="12" fill="#FFF0E9" />

        <g
          fill="none"
          stroke="#F15B32"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="56" y="110" width="21" height="14" rx="2" />
          <path d="M61 129 H72 M66.5 124 V129" />
        </g>

        <text x="101" y="115" fontSize="13" fontWeight="800" fill="#17233D">
          Remote session blocked
        </text>

        <text x="101" y="137" fontSize="10" fill="#65718A">
          AnyDesk · unknown ID · just now
        </text>
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#EDF2FF] text-[#0B1738]">
      <div className="mx-auto grid min-h-[735px] w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[48%_52%] lg:gap-0 lg:px-10 lg:py-14">
        {/* LEFT CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-[590px] lg:mx-0">
          <p className="mb-6 text-[11px] font-extrabold uppercase tracking-[1.5px] text-[#0757FF] sm:text-[13px]">
            THENEXBIT TOTAL SECURITY 2026
          </p>

          <h1 className="m-0 text-[clamp(40px,5vw,60px)] font-extrabold leading-[1.03] tracking-[-2.5px] text-[#0B1738]">
            <span className="block">Stop viruses.</span>
            <span className="block">Stop scammers.</span>
            <span className="block text-[#0757FF]">Stay one step</span>
            <span className="block text-[#0757FF]">ahead.</span>
          </h1>

          <p className="mt-6 max-w-[530px] text-[16px] leading-[1.6] text-[#40516F] sm:text-[19px]">
            Award-grade antivirus, ransomware protection and the only shield
            that blocks remote-access scam calls before a stranger sees your
            screen.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/#pricing"
              className="inline-flex h-[56px] items-center justify-center gap-2.5 rounded-full bg-[#0757FF] px-7 text-sm font-bold text-white shadow-[0_7px_18px_rgba(7,87,255,0.15)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0049DC] hover:shadow-lg"
            >
              <ArrowDownToLine size={19} strokeWidth={2.5} />
              Download free trial
            </Link>

            <Link
              href="/pricing"
              className="inline-flex h-[56px] items-center justify-center rounded-full border-2 border-[#0B1738] bg-transparent px-7 text-sm font-bold text-[#0B1738] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              See plans &amp; prices
            </Link>
          </div>

          {/* TRUST INDICATORS */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {[
              "15 days free, no card",
              "Windows 10 & 11",
              "30-day money-back guarantee",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#465672] sm:text-xs"
              >
                <Check size={14} strokeWidth={2.2} />
                {item}
              </span>
            ))}
          </div>

          {/* RATING */}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 text-emerald-500">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} className="text-[24px]">
                  ★
                </span>
              ))}
            </div>

            <div className="text-[15px] text-[#344563]">
              <strong className="font-extrabold text-[#101B38]">4.7 / 5</strong>
              <span className="mx-1.5">·</span>
              <strong className="font-bold text-[#101B38]">25+</strong>
              <span className="ml-1">Customer Reviews</span>
            </div>
          </div>
        </div>

        {/* RIGHT ILLUSTRATION */}
        <div className="relative mx-auto w-full min-w-0 max-w-[760px] lg:ml-auto">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
