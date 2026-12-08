import { cacheLife } from "next/cache";
import { fetchBackendPublic, isRecord, isStringArray } from "./contentApi";
import type { BackendFeature } from "./backendMappers";

export type FeatureIconKey =
  | "scan"
  | "shield"
  | "bug"
  | "usb"
  | "globe"
  | "alert"
  | "lock"
  | "gauge"
  | "brush"
  | "drive";

export type FeaturesContent = {
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    pillars: [string, string][];
  };
  groups: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    features: {
      icon: FeatureIconKey;
      title: string;
      description: string;
    }[];
  }[];
  closing: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: {
      icon: "shield" | "book" | "message";
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaDescription: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
};

function isFeaturesContent(value: unknown): value is FeaturesContent {
  if (
    !isRecord(value) ||
    !isRecord(value.hero) ||
    !Array.isArray(value.groups) ||
    !isRecord(value.closing)
  ) {
    return false;
  }

  return (
    typeof value.hero.badge === "string" &&
    typeof value.hero.description === "string" &&
    Array.isArray(value.hero.pillars) &&
    value.hero.pillars.every((item) => isStringArray(item) && item.length === 2) &&
    Array.isArray(value.closing.highlights)
  );
}

const localFeaturesContent: FeaturesContent = {
  hero: {
    badge: "THE NEXBIT CAPABILITIES",
    titlePrefix: "Multi-layered defense built for",
    titleHighlight: "real-world threats.",
    description:
      "Every module inside The Nexbit works together—combining fast local detection, cloud threat intelligence, anti-scam controls, and system tune-up tools.",
    primaryCta: { label: "Explore All Modules", href: "#security-features" },
    secondaryCta: { label: "Product Overview", href: "/products" },
    pillars: [
      ["01", "Zero-day antivirus"],
      ["02", "Phishing & scam block"],
      ["03", "Ransomware vault"],
      ["04", "PC performance"],
    ],
  },
  groups: [
    {
      id: "security",
      eyebrow: "CORE SECURITY",
      title: "Malware, exploit & device protection",
      description:
        "Always-on defense engineered to stop viruses, trojans, worms, and fileless attacks before they can execute.",
      features: [
        {
          icon: "scan",
          title: "AI & Signature Antivirus",
          description:
            "Combines hourly updated threat definitions with cloud behavioral heuristics to detect both known malware and brand-new variants.",
        },
        {
          icon: "shield",
          title: "Real-Time Active Shield",
          description:
            "Continuously watches file downloads, background scripts, and running processes—quarantining threats in milliseconds.",
        },
        {
          icon: "bug",
          title: "Zero-Day Exploit Guard",
          description:
            "Hardens browsers, PDF readers, and office suites against memory injection and unpatched vulnerability exploits.",
        },
        {
          icon: "usb",
          title: "USB & Removable Drive Guard",
          description:
            "Automatically scans flash drives, SD cards, and external hard disks the moment they connect to stop autorun malware.",
        },
      ],
    },
    {
      id: "online-safety",
      eyebrow: "ONLINE & SCAM SAFETY",
      title: "Safer browsing & remote-scam defense",
      description:
        "Proactive network and session filtering that protects you from malicious websites and live tech-support scammers.",
      features: [
        {
          icon: "globe",
          title: "Real-Time Web & Phishing Shield",
          description:
            "Inspects links before pages load, blocking spoofed banking logins, malicious ads, and compromised download mirrors.",
        },
        {
          icon: "alert",
          title: "Remote-Access Scam Blocker",
          description:
            "Detects unexpected remote-control sessions from tools like AnyDesk or TeamViewer and alerts trusted family contacts via SMS.",
        },
      ],
    },
    {
      id: "privacy-performance",
      eyebrow: "PRIVACY & PERFORMANCE",
      title: "Ransomware defense, privacy & PC cleanup",
      description:
        "Protect irreplaceable personal files and eliminate clutter that slows down Windows startup and browsing.",
      features: [
        {
          icon: "lock",
          title: "Ransomware Folder Vault",
          description:
            "Restricts Documents, Pictures, and Desktop access to verified applications so unauthorized encryption attempts fail instantly.",
        },
        {
          icon: "gauge",
          title: "Startup & System Speed-Up",
          description:
            "Identifies resource-heavy background programs and temporary junk files so your Windows PC boots and responds faster.",
        },
        {
          icon: "brush",
          title: "Cross-Browser Privacy Cleaner",
          description:
            "Clears tracking cookies, cached session fragments, and browsing history across Chrome, Edge, and Firefox in one click.",
        },
        {
          icon: "drive",
          title: "Deep Drive & Shredder Utility",
          description:
            "Run scheduled full-disk audits and permanently shred sensitive files beyond forensic recovery.",
        },
      ],
    },
  ],
  closing: {
    eyebrow: "THE NEXBIT ARCHITECTURE",
    title: "Built to protect without slowing you down.",
    description:
      "Security shouldn't interrupt your workday with false alarms or sluggish scans. Every feature is tuned for quiet, automatic protection.",
    highlights: [
      {
        icon: "shield",
        title: "Zero-upload cloud checks",
        description:
          "Only anonymous cryptographic hashes leave your PC during cloud lookups—your files stay strictly private.",
      },
      {
        icon: "book",
        title: "Clear security alerts",
        description:
          "Plain-English notifications explain exactly what was blocked and why, with zero confusing jargon.",
      },
      {
        icon: "message",
        title: "Direct support access",
        description:
          "Reach real security specialists whenever you need help installing, configuring, or checking a suspicious file.",
      },
    ],
    ctaTitle: "Try every feature free for 10 days.",
    ctaDescription:
      "Install The Nexbit on Windows 10 or 11 and experience full protection with zero commitment.",
    primaryCta: { label: "Download Free Trial", href: "/download-installer" },
    secondaryCta: { label: "Compare Plans", href: "/pricing" },
  },
};

const FEATURE_ICON_MAP: Record<string, FeatureIconKey> = {
  scan: "scan",
  "shield-check": "shield",
  shield: "shield",
  bug: "bug",
  usb: "usb",
  globe: "globe",
  smartphone: "alert",
  alert: "alert",
  lock: "lock",
  eye: "lock",
  zap: "gauge",
  gauge: "gauge",
  brush: "brush",
  drive: "drive",
};

export async function getFeaturesContent(): Promise<FeaturesContent> {
  "use cache";
  cacheLife("minutes");

  const features = await fetchBackendPublic<BackendFeature[]>("/features");
  if (!features) {
    return localFeaturesContent;
  }

  // Merge live backend features with structured groups when additional CMS modules exist.
  const backendModules = features.filter(
    (item) => item.category !== "LAYER" && item.category !== "CAPABILITY",
  );

  if (backendModules.length === 0) {
    return localFeaturesContent;
  }

  const mappedExtraGroup = {
    id: "platform-modules",
    eyebrow: "CMS MODULES",
    title: "Additional protection modules",
    description: "Configured dynamically from The Nexbit security platform.",
    features: backendModules.map((item) => ({
      icon: FEATURE_ICON_MAP[item.iconName ?? ""] ?? "shield",
      title: item.title,
      description: item.description,
    })),
  };

  const merged: FeaturesContent = {
    ...localFeaturesContent,
    groups: [...localFeaturesContent.groups, mappedExtraGroup],
  };

  if (!isFeaturesContent(merged)) {
    throw new Error("The features content response from /api/v1/public/features is invalid.");
  }

  return merged;
}
