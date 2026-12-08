import { cacheLife } from "next/cache";
import { fetchBackendPublic, isRecord, isStringArray } from "./contentApi";
import {
  extractIncludedFeatures,
  formatCurrencyPrice,
  getPlanVisuals,
  mapHeroHeadlineLines,
  mapSettingBullets,
  mapStandardItem,
  mapStatsMetadata,
  resolvePlanCtaHref,
  resolveSafeHref,
  type BackendFeature,
  type BackendHomePayload,
} from "./backendMappers";

export type HomeHeroContent = {
  eyebrow: string;
  headlineLines: [string, string, string, string];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  trustIndicators: string[];
  ratingScore: string;
  ratingLabel: string;
};

export type TrustBadgeItem = {
  name: string;
  detail: string;
  logo: string;
};

export type FeatureOverviewItem = {
  name: string;
  icon: "shield" | "globe" | "lock" | "phone" | "eye" | "zap";
  color: string;
};

export type HomePlanItem = {
  name: string;
  subtitle: string;
  devices: string;
  duration: string;
  price: string;
  priceDescription: string;
  icon: "shield" | "building";
  popular: boolean;
  color: string;
  sideColor: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
};

export type HomeGuideItem = {
  category: string;
  title: string;
  description: string;
  readTime: string;
  slug: string;
  icon: "globe" | "shield" | "lock";
  iconColor: string;
  iconBg: string;
  number: string;
};

export type HomeFaqItem = {
  question: string;
  answer: string;
};

export type HomeContent = {
  hero: HomeHeroContent;
  trustBadges: TrustBadgeItem[];
  featureOverview: {
    title: string;
    description: string;
    items: FeatureOverviewItem[];
  };
  scamProtection: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    points: string[];
    ctaLabel: string;
    ctaHref: string;
    previewTag: string;
    previewTitle: string;
    previewDescription: string;
    familyAlertText: string;
  };
  antivirusProtection: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
    footnote: string;
    dashboardTitle: string;
    dashboardNote: string;
    scanItems: { name: string; status: string; tone: "danger" | "safe" }[];
  };
  ransomwareShield: {
    eyebrow: string;
    title: string;
    description: string;
    points: string[];
    ctaLabel: string;
    ctaHref: string;
    panelTitle: string;
    protectedFolders: string[];
    alertLabel: string;
    alertText: string;
  };
  performancePrivacy: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
    footnote: string;
    dashboardNote: string;
    metrics: { value: string; label: string; highlight?: boolean }[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    description: string;
    footnote: string;
    groups: {
      title: string;
      items: {
        name: string;
        description: string;
        badge: string;
        logo?: string;
        mark?: string;
        dark?: boolean;
      }[];
    }[];
  };
  pricing: {
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    footnote: string;
    plans: HomePlanItem[];
  };
  linkChecker: {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
    buttonLabel: string;
  };
  socialProof: {
    eyebrow: string;
    title: string;
    description: string;
    statistics: { value: string; label: string; icon: "clock" | "shield" | "monitor" }[];
    features: {
      icon: "scan" | "globe" | "usb";
      title: string;
      description: string;
      tag: string;
      iconBg: string;
      iconColor: string;
    }[];
    additionalCapabilities: { icon: "lock" | "gauge" | "shield"; label: string }[];
    footnote: string;
  };
  business: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
    ctaLabel: string;
    ctaHref: string;
    footnote: string;
    devices: { name: string; detail: string; icon: "monitor" | "laptop" }[];
  };
  guides: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    footnote: string;
    items: HomeGuideItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: HomeFaqItem[];
    contactPrompt: string;
    contactLabel: string;
    contactHref: string;
  };
  bottomCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
  };
};

function hasStrings(record: Record<string, unknown>, fields: string[]): boolean {
  return fields.every((field) => typeof record[field] === "string");
}

function isHomeContent(value: unknown): value is HomeContent {
  if (!isRecord(value)) return false;

  const requiredSections = [
    "hero",
    "featureOverview",
    "scamProtection",
    "antivirusProtection",
    "ransomwareShield",
    "performancePrivacy",
    "certifications",
    "pricing",
    "linkChecker",
    "socialProof",
    "business",
    "guides",
    "faq",
    "bottomCta",
  ] as const;

  if (!requiredSections.every((key) => isRecord(value[key]))) return false;
  if (!Array.isArray(value.trustBadges)) return false;

  const hero = value.hero as Record<string, unknown>;
  const pricing = value.pricing as Record<string, unknown>;
  const faq = value.faq as Record<string, unknown>;
  const guides = value.guides as Record<string, unknown>;

  return (
    hasStrings(hero, ["eyebrow", "description", "ratingScore", "ratingLabel"]) &&
    isStringArray(hero.headlineLines) &&
    hero.headlineLines.length === 4 &&
    isStringArray(hero.trustIndicators) &&
    Array.isArray(pricing.plans) &&
    Array.isArray(faq.items) &&
    Array.isArray(guides.items)
  );
}

const localHomeContent: HomeContent = {
  hero: {
    eyebrow: "THE NEXBIT TOTAL SECURITY 2026",
    headlineLines: [
      "Stop viruses.",
      "Stop scammers.",
      "Stay one step",
      "ahead.",
    ],
    description:
      "Real-time antivirus defense, multi-layer ransomware protection, and the proactive shield that blocks remote-access scam calls before a stranger ever sees your screen.",
    primaryCta: { label: "Start 10-day free trial", href: "/download-installer" },
    secondaryCta: { label: "See plans & prices", href: "/pricing" },
    trustIndicators: [
      "10-day free trial, no card",
      "Windows 10 & 11",
      "30-day money-back guarantee",
    ],
    ratingScore: "4.8 / 5",
    ratingLabel: "1,400+ Verified Reviews",
  },
  trustBadges: [
    {
      name: "AV-TEST",
      detail: "Top-rated malware detection",
      logo: "/logos/av-test.jpg",
    },
    {
      name: "AV-Comparatives",
      detail: "Real-world protection benchmark",
      logo: "/logos/av-comparatives.png",
    },
    {
      name: "Virus Bulletin",
      detail: "VB100 threat engine standard",
      logo: "/logos/virus-bulletin.png",
    },
    {
      name: "AMTSO",
      detail: "Transparent anti-malware testing",
      logo: "/logos/amtso.svg",
    },
  ],
  featureOverview: {
    title: "Everything your PC needs, in one lightweight app",
    description:
      "One install, one license, six synchronized defense layers built to run silently in the background.",
    items: [
      { name: "Antivirus", icon: "shield", color: "#075BFF" },
      { name: "Web shield", icon: "globe", color: "#075BFF" },
      { name: "Ransomware", icon: "lock", color: "#00A96B" },
      { name: "Anti-scam", icon: "phone", color: "#F04416" },
      { name: "Privacy", icon: "eye", color: "#7547FF" },
      { name: "PC speed-up", icon: "zap", color: "#7547FF" },
    ],
  },
  scamProtection: {
    eyebrow: "ONLY IN THE NEXBIT",
    titleLine1: 'That "Microsoft support" call',
    titleLine2: "can't get into your PC",
    description:
      "Tech-support scammers trick victims into installing remote-access tools like AnyDesk or TeamViewer. The Nexbit detects unexpected remote sessions and locks control before anyone touches your files.",
    points: [
      "Automatically blocks unrecognized remote-access sessions in real time",
      "Flags suspicious incoming connection IDs with one-click block control",
      "Sends instant SMS alerts to a trusted family member when a scam attempt occurs",
    ],
    ctaLabel: "How scam protection works",
    ctaHref: "/features",
    previewTag: "REMOTE SHIELD ACTIVE",
    previewTitle: "Blocked unauthorized remote session",
    previewDescription:
      "AnyDesk connection from an untrusted ID was automatically paused before screen sharing began.",
    familyAlertText: "SMS alert sent to your trusted family contact",
  },
  antivirusProtection: {
    eyebrow: "ANTIVIRUS & WEB PROTECTION",
    title: "Every file, download and website, checked in real time",
    description:
      "The Nexbit inspects downloads, executables, scripts, and web links the moment they hit your Windows PC—stopping zero-day trojans, spyware, and phishing domains without slowing your workflow.",
    benefits: [
      "Cloud hash lookups verify unknown files in milliseconds without uploading your documents",
      "Automatic USB and external drive scanning the instant a device is plugged in",
      "Local signature database keeps full threat protection active even offline",
    ],
    footnote:
      "Real-time telemetry engine continuously updated with fresh threat signatures every hour.",
    dashboardTitle: "Live threat monitor · Active",
    dashboardNote:
      "Real-time file, USB, and web traffic protection running with < 1% CPU usage.",
    scanItems: [
      {
        name: "invoice_march.pdf.exe",
        status: "Quarantined",
        tone: "danger",
      },
      {
        name: "chrome_setup.exe",
        status: "Verified Safe",
        tone: "safe",
      },
      {
        name: "USB drive (E:) · 412 files",
        status: "Clean",
        tone: "safe",
      },
      {
        name: "free-movie-download.site",
        status: "Phishing Blocked",
        tone: "danger",
      },
    ],
  },
  ransomwareShield: {
    eyebrow: "RANSOMWARE SHIELD",
    title: "Your photos and documents stay yours",
    description:
      "Modern ransomware can encrypt thousands of personal files in seconds. The Nexbit isolates your critical folders so only trusted, signed applications can ever modify them.",
    points: [
      "Protects Documents, Pictures, Desktop, and custom work directories",
      "Behavioral monitoring stops suspicious bulk file encryption immediately",
      "Zero-trust folder guard blocks unauthorized apps from renaming or locking files",
    ],
    ctaLabel: "Explore protection features",
    ctaHref: "/features",
    panelTitle: "Protected folders",
    protectedFolders: ["Documents", "Pictures", "Desktop"],
    alertLabel: "Shield action:",
    alertText:
      "Blocked unsigned process attempting to modify files inside Documents.",
  },
  performancePrivacy: {
    eyebrow: "PERFORMANCE & PRIVACY",
    title: "A faster, cleaner Windows, without extra apps",
    description:
      "Keep your PC running like day one. Built-in cleanup and privacy tools remove temporary system clutter, tame slow startup apps, and erase tracking cookies across every browser.",
    benefits: [
      "Deep junk cleaner and smart startup impact manager",
      "One-click privacy wiper for Chrome, Edge, and Firefox traces",
      "Permanent file shredder for sensitive financial and personal documents",
    ],
    footnote:
      "Scheduled background maintenance runs only while your PC is idle.",
    dashboardNote:
      "Typical first-run scan summary across temporary caches, startup entries, and browser traces.",
    metrics: [
      { value: "4.2 GB", label: "Junk files cleared" },
      { value: "11", label: "Startup apps optimized" },
      { value: "2,380", label: "Tracking traces wiped" },
      { value: "1-Click", label: "Full PC tune-up", highlight: true },
    ],
  },
  certifications: {
    eyebrow: "SECURITY STANDARDS & BENCHMARKS",
    title: "Engineered around recognized security standards",
    description:
      "Our threat engine, testing methodology, and cloud privacy controls are aligned with leading independent cybersecurity labs and enterprise compliance frameworks.",
    footnote:
      "Independent testing organizations and standards listed reflect industry benchmarks used across our security architecture and compliance controls.",
    groups: [
      {
        title: "Independent testing benchmarks",
        items: [
          {
            name: "AV-TEST",
            description:
              "Evaluated across real-world malware detection, zero-day protection, and system performance.",
            badge: "Lab Benchmark",
            logo: "/logos/av-test.jpg",
          },
          {
            name: "AV-Comparatives",
            description:
              "Continuous real-world threat protection and low false-positive testing standards.",
            badge: "Lab Benchmark",
            logo: "/logos/av-comparatives.png",
          },
          {
            name: "SE Labs",
            description:
              "Endpoint threat resistance covering targeted attacks and drive-by downloads.",
            badge: "Lab Benchmark",
            logo: "/logos/se-labs.png",
          },
          {
            name: "MRG Effitas",
            description:
              "Specialized banking trojan, ransomware, and financial malware detection benchmarks.",
            badge: "Lab Benchmark",
            mark: "MRG",
          },
          {
            name: "Virus Bulletin",
            description:
              "VB100 malware recognition methodology for consistent signature and heuristic accuracy.",
            badge: "Lab Benchmark",
            logo: "/logos/virus-bulletin.png",
          },
          {
            name: "AVLab",
            description:
              "Multi-stage cybersecurity lab validation against malicious files and phishing URLs.",
            badge: "Lab Benchmark",
            logo: "/logos/avlab.svg",
          },
        ],
      },
      {
        title: "Ecosystem & testing standards",
        items: [
          {
            name: "Microsoft Windows Security",
            description:
              "Native Windows Security Center integration for seamless Windows 10 and 11 compatibility.",
            badge: "OS Integration",
            mark: "MS",
          },
          {
            name: "AMTSO",
            description:
              "Built in alignment with Anti-Malware Testing Standards Organization telemetry guidelines.",
            badge: "Industry Standard",
            logo: "/logos/amtso.svg",
          },
          {
            name: "OPSWAT",
            description:
              "Endpoint compliance compatibility for enterprise posture and device health checks.",
            badge: "Ecosystem",
            logo: "/logos/opswat.svg",
            dark: true,
          },
        ],
      },
      {
        title: "Privacy & cloud compliance",
        items: [
          {
            name: "ISO/IEC 27001",
            description:
              "Information security management practices protecting cloud threat intelligence infrastructure.",
            badge: "Security Control",
            mark: "ISO",
          },
          {
            name: "SOC 2 Type II",
            description:
              "Operational controls for availability, confidentiality, and secure telemetry handling.",
            badge: "Audit Standard",
            mark: "SOC 2",
          },
          {
            name: "Zero-Upload Hash Privacy",
            description:
              "Cloud scans transmit only cryptographic file hashes—never your personal documents.",
            badge: "Privacy Design",
            mark: "SEC",
          },
        ],
      },
    ],
  },
  pricing: {
    badge: "CHOOSE YOUR PROTECTION",
    title: "Find the right protection for your needs",
    description:
      "Simple annual plans for personal Windows PCs, multi-device households, and growing teams—all backed by a 10-day free trial.",
    highlights: [
      "10-day full-feature free trial",
      "30-day money-back guarantee",
    ],
    footnote:
      "All annual subscriptions include automatic threat definition updates, 24/7 cloud protection, and dedicated customer support.",
    plans: [
      {
        name: "Antivirus",
        subtitle: "Essential PC protection",
        devices: "1 PC",
        duration: "1 year",
        price: "$29.99 / yr",
        priceDescription: "$2.50 / month billed annually · 1 Windows PC",
        icon: "shield",
        popular: false,
        color: "#1680D9",
        sideColor: "#07549B",
        ctaLabel: "Start 10-day free trial",
        ctaHref: "/download-installer",
        features: [
          "Real-time antivirus & malware engine",
          "Web & phishing shield",
          "Ransomware folder protection",
          "Automatic USB drive scanning",
          "24/7 email support",
        ],
      },
      {
        name: "Total Security",
        subtitle: "Complete protection for home & family",
        devices: "Up to 5 PCs",
        duration: "1 year",
        price: "$49.99 / yr",
        priceDescription: "$4.17 / month billed annually · Up to 5 PCs",
        icon: "shield",
        popular: true,
        color: "#0757E8",
        sideColor: "#073A9B",
        ctaLabel: "Start 10-day free trial",
        ctaHref: "/download-installer",
        features: [
          "Everything in Antivirus",
          "Anti-scam & remote-access shield",
          "Instant SMS alerts to family",
          "PC clean-up & browser privacy tools",
          "Priority phone & chat support",
        ],
      },
      {
        name: "Business",
        subtitle: "Endpoint security for teams",
        devices: "5+ PCs",
        duration: "1 year",
        price: "$129.99 / yr",
        priceDescription: "Starts at 5 workstations · Volume discounts available",
        icon: "building",
        popular: false,
        color: "#263957",
        sideColor: "#14233F",
        ctaLabel: "Request business quote",
        ctaHref: "/contact",
        features: [
          "Everything in Total Security",
          "Centralized web admin console",
          "Instant license seat management",
          "Tamper-proof locked policies",
          "Dedicated priority business support",
        ],
      },
    ],
  },
  linkChecker: {
    eyebrow: "Free security tool",
    title: "Got a link you're not sure about?",
    description:
      "Paste any URL below to check it for known phishing patterns, suspicious redirects, or unsafe domains before you click.",
    placeholder: "https://example.com",
    buttonLabel: "Check link",
  },
  socialProof: {
    eyebrow: "THE NEXBIT SECURITY",
    title: "Built for everyday digital protection",
    description:
      "Lightweight Windows security engineered to stop modern malware, phishing links, and remote-access scams without getting in your way.",
    statistics: [
      { value: "10 Days", label: "Free full-feature trial", icon: "clock" },
      { value: "3 Plans", label: "Home to business coverage", icon: "shield" },
      { value: "Up to 5", label: "PCs on Total Security", icon: "monitor" },
    ],
    features: [
      {
        icon: "scan",
        title: "Real-time protection",
        description:
          "Continuous behavioral and signature scanning intercepts trojans, spyware, and suspicious scripts before they execute.",
        tag: "ANTIVIRUS",
        iconBg: "bg-[#E4EDFF]",
        iconColor: "text-[#075CFF]",
      },
      {
        icon: "globe",
        title: "Safer browsing",
        description:
          "Inspects URLs in real time to block spoofed banking pages, fake login forms, and malicious download links.",
        tag: "WEB PROTECTION",
        iconBg: "bg-[#E1F7EE]",
        iconColor: "text-[#079568]",
      },
      {
        icon: "usb",
        title: "USB & drive guard",
        description:
          "Automatically scans flash drives and external hard disks the moment they connect to prevent portable malware spread.",
        tag: "DEVICE PROTECTION",
        iconBg: "bg-[#FFF0E3]",
        iconColor: "text-[#E77A25]",
      },
    ],
    additionalCapabilities: [
      { icon: "lock", label: "Zero-upload privacy" },
      { icon: "gauge", label: "Ultra-lightweight footprint" },
      { icon: "shield", label: "Anti-scam remote shield" },
    ],
    footnote:
      "Compatible with Windows 10 and Windows 11 (64-bit) with hourly cloud threat updates.",
  },
  business: {
    eyebrow: "THE NEXBIT BUSINESS",
    title: "Protect every PC in the office from one screen",
    description:
      "Monitor device health across every workstation, trigger remote scans, enforce locked security policies, and assign seats without walking desk to desk.",
    benefits: [
      "Live security status across all office desktops and laptops",
      "Push scheduled scans and policy rules centrally in seconds",
      "Reassign and renew endpoint licenses from one dashboard",
    ],
    ctaLabel: "Get a business quote",
    ctaHref: "/contact",
    footnote:
      "Volume licensing available for 5 to 500+ Windows workstations.",
    devices: [
      {
        name: "Office Desktop 01",
        detail: "Windows 11 · Main office",
        icon: "monitor",
      },
      {
        name: "Sales Laptop 04",
        detail: "Windows 11 · Field sales",
        icon: "laptop",
      },
      {
        name: "Finance Workstation",
        detail: "Windows 10 · Accounts",
        icon: "monitor",
      },
      {
        name: "Design Workstation",
        detail: "Windows 11 · Creative team",
        icon: "monitor",
      },
    ],
  },
  guides: {
    eyebrow: "THE NEXBIT · LEARNING CENTRE",
    title: "Stay safe online with practical guides",
    description:
      "Clear, actionable advice from our security team on spotting scams, verifying downloads, and hardening your Windows PC.",
    ctaLabel: "Explore all guides",
    ctaHref: "/blog",
    footnote:
      "Written by The Nexbit Threat Research team to help everyday users stay protected.",
    items: [
      {
        category: "ONLINE SAFETY",
        title: "A safer checklist for downloading desktop software",
        description:
          "Verify publisher domains, inspect installers, and avoid bundled adware or tampered mirrors.",
        readTime: "3 min read",
        slug: "download-software-safely",
        icon: "globe",
        iconColor: "text-[#0757FF]",
        iconBg: "bg-[#E7EEFF]",
        number: "01",
      },
      {
        category: "SCAM PROTECTION",
        title: "How to recognize an unexpected remote-access request",
        description:
          "Understand how fake tech-support callers operate and what to do if someone asks to control your PC.",
        readTime: "4 min read",
        slug: "recognize-remote-access-scams",
        icon: "shield",
        iconColor: "text-[#079568]",
        iconBg: "bg-[#E2F7ED]",
        number: "02",
      },
      {
        category: "DEVICE SECURITY",
        title: "Why keeping your Windows device updated matters",
        description:
          "Simple maintenance habits, security patches, and backup routines that keep your files resilient.",
        readTime: "3 min read",
        slug: "keep-windows-devices-updated",
        icon: "lock",
        iconColor: "text-[#D97728]",
        iconBg: "bg-[#FFF0E3]",
        number: "03",
      },
    ],
  },
  faq: {
    eyebrow: "GOT QUESTIONS?",
    title: "Frequently asked questions",
    description:
      "Clear answers about The Nexbit Antivirus, our 10-day free trial, system support, and plans.",
    items: [
      {
        question: "What is The Nexbit Antivirus?",
        answer:
          "The Nexbit is a modern Windows security suite combining real-time antivirus scanning, ransomware folder protection, phishing web blocking, PC performance cleanup, and remote-access scam defense in one lightweight app.",
      },
      {
        question: "Does The Nexbit offer a free trial?",
        answer:
          "Yes. Every new installation includes a full-feature 10-day free trial with no credit card required so you can test real-time protection, ransomware defense, and cleanup tools on your PC.",
      },
      {
        question: "What protection plans are available?",
        answer:
          "We offer three plans: Antivirus ($29.99/yr for 1 PC), Total Security ($49.99/yr for up to 5 PCs with anti-scam shield and cleanup tools), and Business ($129.99/yr for 5+ workstations with central management).",
      },
      {
        question:
          "What is the difference between Antivirus and Total Security?",
        answer:
          "Antivirus delivers essential real-time malware, web phishing, USB, and ransomware defense for 1 PC. Total Security expands coverage to up to 5 PCs and adds our remote-access scam shield, family SMS alerts, browser privacy wiper, and PC speed-up tools.",
      },
      {
        question: "Will The Nexbit slow down my Windows PC?",
        answer:
          "No. Cloud hash verification offloads heavy threat intelligence checks, keeping typical background memory under 150 MB and scheduling deep system maintenance only when your computer is idle.",
      },
      {
        question: "How does remote-access scam protection work?",
        answer:
          "When remote-access tools like AnyDesk or TeamViewer attempt to initiate an incoming session from an unrecognized source, The Nexbit pauses the connection, alerts you immediately, and optionally notifies a trusted family contact by SMS.",
      },
      {
        question: "How can I get help or billing support?",
        answer:
          "Visit our Support Center for setup and troubleshooting guides, or reach our team directly through the Contact page for installation, licensing, or business quote requests.",
      },
    ],
    contactPrompt: "Still have questions?",
    contactLabel: "Contact The Nexbit team",
    contactHref: "/contact",
  },
  bottomCta: {
    eyebrow: "PROTECT YOUR PC TODAY",
    title: "Make your digital safety a priority",
    description:
      "Download The Nexbit and get real-time virus, ransomware, and scam protection running on your Windows PC in under two minutes.",
    primaryCta: { label: "Download 10-day free trial", href: "/download-installer" },
    secondaryCta: { label: "Compare plans", href: "/pricing" },
    highlights: [
      "10-day free trial",
      "Windows 10 & 11 ready",
      "30-day money-back guarantee",
    ],
  },
};

const LAYER_ICON_MAP: Record<
  string,
  { icon: FeatureOverviewItem["icon"]; color: string }
> = {
  "shield-check": { icon: "shield", color: "#075BFF" },
  globe: { icon: "globe", color: "#075BFF" },
  lock: { icon: "lock", color: "#00A96B" },
  smartphone: { icon: "phone", color: "#F04416" },
  eye: { icon: "eye", color: "#7547FF" },
  zap: { icon: "zap", color: "#7547FF" },
};

const CAPABILITY_ICON_MAP: Record<
  string,
  {
    icon: "scan" | "globe" | "usb";
    iconBg: string;
    iconColor: string;
    defaultTag: string;
  }
> = {
  scan: {
    icon: "scan",
    iconBg: "bg-[#E4EDFF]",
    iconColor: "text-[#075CFF]",
    defaultTag: "ANTIVIRUS",
  },
  globe: {
    icon: "globe",
    iconBg: "bg-[#E1F7EE]",
    iconColor: "text-[#079568]",
    defaultTag: "WEB PROTECTION",
  },
  usb: {
    icon: "usb",
    iconBg: "bg-[#FFF0E3]",
    iconColor: "text-[#E77A25]",
    defaultTag: "DEVICE PROTECTION",
  },
};

function mergeHomeContent(backend: BackendHomePayload): HomeContent {
  const { settings, plans, features, standards, faqs } = backend;
  const heroSetting = settings.hero_section;
  const scamSetting = settings.scam_callout;
  const statsSetting = settings.highlights_stats;

  const mappedLayers: FeatureOverviewItem[] =
    features.layers.length > 0
      ? features.layers.map((layer: BackendFeature) => {
          const visual = LAYER_ICON_MAP[layer.iconName ?? ""] ?? {
            icon: "shield" as const,
            color: "#075BFF",
          };
          return {
            name: layer.title,
            icon: visual.icon,
            color: visual.color,
          };
        })
      : localHomeContent.featureOverview.items;

  const mappedCapabilities =
    features.capabilities.length > 0
      ? features.capabilities.map((cap: BackendFeature, idx: number) => {
          const fallbackIcons: ("scan" | "globe" | "usb")[] = [
            "scan",
            "globe",
            "usb",
          ];
          const iconKey = cap.iconName ?? fallbackIcons[idx % fallbackIcons.length];
          const visual =
            CAPABILITY_ICON_MAP[iconKey] ?? CAPABILITY_ICON_MAP.scan;
          return {
            icon: visual.icon,
            title: cap.title,
            description: cap.description,
            tag: cap.eyebrow || visual.defaultTag,
            iconBg: visual.iconBg,
            iconColor: visual.iconColor,
          };
        })
      : localHomeContent.socialProof.features;

  const mappedPlans: HomePlanItem[] =
    plans.length > 0
      ? plans.map((plan) => {
          const visual = getPlanVisuals(plan);
          const { price } = formatCurrencyPrice(
            plan.priceAmount,
            plan.currency,
            plan.pricingLabel,
          );
          return {
            name: plan.name,
            subtitle: plan.tagline,
            devices: plan.deviceLimitLabel,
            duration: plan.billingPeriodLabel.toLowerCase(),
            price,
            priceDescription: plan.pricingSubLabel ?? plan.pricingLabel,
            icon: visual.icon,
            popular: plan.isFeatured,
            color: visual.color,
            sideColor: visual.sideColor,
            ctaLabel: plan.ctaLabel,
            ctaHref: resolvePlanCtaHref(plan),
            features: extractIncludedFeatures(plan),
          };
        })
      : localHomeContent.pricing.plans;

  const standardGroups = [
    {
      title: "Independent testing benchmarks",
      items: standards.TESTING_ORG.map(mapStandardItem),
    },
    {
      title: "Ecosystem & testing standards",
      items: standards.INDUSTRY_PROGRAMME.map(mapStandardItem),
    },
    {
      title: "Privacy & cloud compliance",
      items: standards.SECURITY_STANDARD.map(mapStandardItem),
    },
  ].filter((group) => group.items.length > 0);

  return {
    ...localHomeContent,
    hero: {
      ...localHomeContent.hero,
      eyebrow: heroSetting?.subtitle || localHomeContent.hero.eyebrow,
      headlineLines: mapHeroHeadlineLines(
        heroSetting,
        localHomeContent.hero.headlineLines,
      ),
      description:
        heroSetting?.description || localHomeContent.hero.description,
    },
    featureOverview: {
      ...localHomeContent.featureOverview,
      items: mappedLayers,
    },
    scamProtection: {
      ...localHomeContent.scamProtection,
      eyebrow: scamSetting?.subtitle || localHomeContent.scamProtection.eyebrow,
      description:
        scamSetting?.description || localHomeContent.scamProtection.description,
      points: mapSettingBullets(
        scamSetting,
        localHomeContent.scamProtection.points,
      ),
      ctaLabel:
        scamSetting?.ctaLabel || localHomeContent.scamProtection.ctaLabel,
      ctaHref: resolveSafeHref(
        scamSetting?.ctaUrl,
        localHomeContent.scamProtection.ctaHref,
      ),
    },
    certifications: {
      ...localHomeContent.certifications,
      groups:
        standardGroups.length > 0
          ? standardGroups
          : localHomeContent.certifications.groups,
    },
    pricing: {
      ...localHomeContent.pricing,
      plans: mappedPlans,
    },
    socialProof: {
      ...localHomeContent.socialProof,
      eyebrow: statsSetting?.subtitle || localHomeContent.socialProof.eyebrow,
      title: statsSetting?.title || localHomeContent.socialProof.title,
      description:
        statsSetting?.description || localHomeContent.socialProof.description,
      statistics: mapStatsMetadata(
        statsSetting,
        localHomeContent.socialProof.statistics,
      ),
      features: mappedCapabilities,
    },
    faq: {
      ...localHomeContent.faq,
      items:
        faqs.length > 0
          ? faqs.map((item) => ({
              question: item.question,
              answer: item.answer,
            }))
          : localHomeContent.faq.items,
    },
  };
}

export async function getHomeContent(): Promise<HomeContent> {
  "use cache";
  cacheLife("minutes");

  const backend = await fetchBackendPublic<BackendHomePayload>("/home");
  if (!backend || !isRecord(backend)) {
    return localHomeContent;
  }

  const merged = mergeHomeContent(backend);
  if (!isHomeContent(merged)) {
    throw new Error("The website content response from /api/v1/public/home is invalid.");
  }

  return merged;
}
