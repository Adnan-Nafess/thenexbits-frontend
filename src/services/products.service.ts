import { cacheLife } from "next/cache";
import { fetchBackendPublic, isRecord, isStringArray } from "./contentApi";
import type { BackendFeature } from "./backendMappers";

export type ProductsContent = {
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
    cardSubtitle: string;
    cardTag: string;
    cardHeadline: string;
    cardSubline: string;
    cardMetrics: { title: string; description: string }[];
  };
  overview: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
  };
  securityAreas: {
    eyebrow: string;
    title: string;
    description: string;
    items: {
      number: string;
      icon: "scan" | "shield" | "globe" | "alert" | "lock" | "gauge";
      title: string;
      description: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    cards: {
      icon: "monitor" | "laptop";
      title: string;
      description: string;
      dark?: boolean;
    }[];
  };
  closing: {
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
};

function isProductsContent(value: unknown): value is ProductsContent {
  if (
    !isRecord(value) ||
    !isRecord(value.hero) ||
    !isRecord(value.overview) ||
    !isRecord(value.securityAreas) ||
    !isRecord(value.experience) ||
    !isRecord(value.closing)
  ) {
    return false;
  }

  return (
    typeof value.hero.badge === "string" &&
    typeof value.hero.description === "string" &&
    isStringArray(value.hero.highlights) &&
    isStringArray(value.overview.benefits) &&
    Array.isArray(value.securityAreas.items) &&
    Array.isArray(value.experience.cards)
  );
}

const localProductsContent: ProductsContent = {
  hero: {
    badge: "THE NEXBIT SUITE",
    titlePrefix: "Complete desktop antivirus for",
    titleHighlight: "modern threats.",
    description:
      "The Nexbit combines real-time malware detection, zero-day ransomware isolation, phishing web protection, and remote-access scam blocking in one fast Windows application.",
    primaryCta: { label: "Download Free Trial", href: "/download-installer" },
    secondaryCta: { label: "Explore Features", href: "/features" },
    highlights: ["10-day free trial", "Lightweight Windows engine"],
    cardSubtitle: "Endpoint Security 2026",
    cardTag: "Protected",
    cardHeadline: "Real-Time Guard Active",
    cardSubline: "Malware, ransomware & web shield enabled.",
    cardMetrics: [
      {
        title: "Cloud Threat Intel",
        description: "Zero-day hash checks in milliseconds",
      },
      {
        title: "Anti-Scam Shield",
        description: "Blocks unauthorized remote sessions",
      },
    ],
  },
  overview: {
    eyebrow: "WHY THE NEXBIT",
    title: "Enterprise-grade protection built for everyday Windows PCs.",
    description:
      "Traditional antivirus suites bog down your system with pop-ups and bloatware. The Nexbit runs quietly in the background, stopping malware and online scams without interrupting your work or gaming.",
    benefits: [
      "Real-time heuristic malware blocking",
      "Ransomware-proof protected folders",
      "Instant phishing & scam URL filtering",
      "Minimal memory & CPU footprint",
    ],
  },
  securityAreas: {
    eyebrow: "SIX LAYERS OF DEFENSE",
    title: "Protection across every attack vector.",
    description:
      "From suspicious email attachments and fake browser downloads to malicious USB drives and tech-support phone scams.",
    items: [
      {
        number: "01",
        icon: "scan",
        title: "Smart Threat Scanning",
        description:
          "Combines local signature matching with cloud behavioral analysis to catch trojans, worms, spyware, and adware fast.",
      },
      {
        number: "02",
        icon: "shield",
        title: "Real-Time File Guard",
        description:
          "Inspects every executable, script, and archive the instant it is downloaded or opened on your system.",
      },
      {
        number: "03",
        icon: "globe",
        title: "Web & Phishing Shield",
        description:
          "Blocks malicious domains, spoofed banking portals, and drive-by download scripts across all major browsers.",
      },
      {
        number: "04",
        icon: "alert",
        title: "Remote-Access Scam Guard",
        description:
          "Detects incoming AnyDesk or TeamViewer control attempts from unknown callers and freezes access until you confirm.",
      },
      {
        number: "05",
        icon: "lock",
        title: "Ransomware & Privacy Vault",
        description:
          "Locks personal Documents, Pictures, and Desktop folders against unauthorized encryption and wipes browser tracking traces.",
      },
      {
        number: "06",
        icon: "gauge",
        title: "PC Tune-Up & Optimizer",
        description:
          "Clears gigabytes of leftover temp files and streamlines heavy startup programs to keep Windows snappy.",
      },
    ],
  },
  experience: {
    eyebrow: "BUILT FOR EVERY DEVICE",
    title: "Seamless security at home and on the move.",
    description:
      "Whether you work from a primary desktop workstation or travel with a laptop on public Wi-Fi, The Nexbit adapts automatically without draining your battery.",
    ctaLabel: "See How It Works",
    ctaHref: "/how-it-works",
    cards: [
      {
        icon: "monitor",
        title: "Home & Office Desktops",
        description:
          "Always-on protection for family PCs, creative workstations, and office terminals.",
      },
      {
        icon: "laptop",
        title: "Travel & Work Laptops",
        description:
          "Battery-aware scanning and web shield protection on coffee-shop and airport networks.",
        dark: true,
      },
    ],
  },
  closing: {
    title: "Ready to secure your Windows PC?",
    description:
      "Try every feature free for 10 days—no credit card required—or compare plans for home and business.",
    primaryCta: { label: "Download Free Trial", href: "/download-installer" },
    secondaryCta: { label: "View Pricing Plans", href: "/pricing" },
  },
};

const PRODUCT_ICON_MAP: Record<
  string,
  ProductsContent["securityAreas"]["items"][number]["icon"]
> = {
  scan: "scan",
  "shield-check": "shield",
  shield: "shield",
  globe: "globe",
  smartphone: "alert",
  alert: "alert",
  lock: "lock",
  eye: "lock",
  zap: "gauge",
  gauge: "gauge",
};

export async function getProductsContent(): Promise<ProductsContent> {
  "use cache";
  cacheLife("minutes");

  const features = await fetchBackendPublic<BackendFeature[]>("/features?category=LAYER");
  if (!features || features.length === 0) {
    return localProductsContent;
  }

  const mappedItems = features.map((item, index) => ({
    number: String(index + 1).padStart(2, "0"),
    icon: PRODUCT_ICON_MAP[item.iconName ?? ""] ?? "shield",
    title: item.title,
    description: item.description,
  }));

  const merged: ProductsContent = {
    ...localProductsContent,
    securityAreas: {
      ...localProductsContent.securityAreas,
      items: mappedItems,
    },
  };

  if (!isProductsContent(merged)) {
    throw new Error("The products content response from /api/v1/public/features is invalid.");
  }

  return merged;
}
