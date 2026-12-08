import { isRecord, isStringArray } from "./contentApi";

export type BackendSiteSetting = {
  key: string;
  section: string;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  ctaLabel: string | null;
  ctaUrl: string | null;
  imageUrl: string | null;
  metadata: Record<string, unknown> | null;
};

export type BackendPlanFeature = {
  id: string;
  label: string;
  isIncluded: boolean;
  sortOrder: number;
};

export type BackendPlan = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  deviceLimitLabel: string;
  billingPeriodLabel: string;
  pricingLabel: string;
  pricingSubLabel: string | null;
  priceAmount: string | number | null;
  currency: string;
  badgeText: string | null;
  isFeatured: boolean;
  ctaLabel: string;
  ctaType: "FREE_TRIAL" | "BUSINESS_QUOTE" | "BUY_NOW";
  imageUrl: string | null;
  trialDays: number;
  sortOrder: number;
  features: BackendPlanFeature[];
};

export type BackendFeature = {
  id: string;
  slug: string;
  category: string;
  eyebrow: string | null;
  title: string;
  description: string;
  iconName: string | null;
  imageUrl: string | null;
  sortOrder: number;
};

export type BackendStandard = {
  id: string;
  slug: string;
  groupType: "TESTING_ORG" | "INDUSTRY_PROGRAMME" | "SECURITY_STANDARD";
  name: string;
  shortCode: string | null;
  description: string;
  badgeLabel: string;
  logoUrl: string | null;
  referenceUrl: string | null;
  sortOrder: number;
};

export type BackendFaq = {
  id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
};

export type BackendRelease = {
  id: string;
  version: string;
  platform: "WINDOWS" | "MACOS" | "LINUX";
  downloadUrl: string;
  fileSizeLabel: string | null;
  sha256Checksum: string | null;
  releaseNotes: string | null;
  updatedAt: string;
};

export type BackendHomePayload = {
  settings: Record<string, BackendSiteSetting>;
  plans: BackendPlan[];
  features: {
    layers: BackendFeature[];
    capabilities: BackendFeature[];
    all: BackendFeature[];
  };
  standards: {
    TESTING_ORG: BackendStandard[];
    INDUSTRY_PROGRAMME: BackendStandard[];
    SECURITY_STANDARD: BackendStandard[];
  };
  faqs: BackendFaq[];
  latestReleases: BackendRelease[];
};

const PLAN_VISUAL_DEFAULTS: Record<
  string,
  { color: string; sideColor: string; icon: "shield" | "building" }
> = {
  antivirus: { color: "#1680D9", sideColor: "#07549B", icon: "shield" },
  "total-security": { color: "#0757E8", sideColor: "#073A9B", icon: "shield" },
  business: { color: "#263957", sideColor: "#14233F", icon: "building" },
};

const LOCAL_STANDARD_LOGOS: Record<string, { logo?: string; dark?: boolean }> = {
  "av-test": { logo: "/logos/av-test.jpg" },
  "av-comparatives": { logo: "/logos/av-comparatives.png" },
  "se-labs": { logo: "/logos/se-labs.png" },
  "virus-bulletin": { logo: "/logos/virus-bulletin.png" },
  avlab: { logo: "/logos/avlab.svg" },
  amtso: { logo: "/logos/amtso.svg" },
  opswat: { logo: "/logos/opswat.svg", dark: true },
};

export function formatCurrencyPrice(
  priceAmount: string | number | null,
  currency: string,
  fallbackLabel: string,
): { price: string; period: string; isNumeric: boolean } {
  if (priceAmount !== null && priceAmount !== undefined && priceAmount !== "") {
    const numeric = Number(priceAmount);
    if (!Number.isNaN(numeric) && numeric > 0) {
      const symbol = currency === "USD" ? "$" : `${currency} `;
      return {
        price: `${symbol}${numeric.toFixed(2)}`,
        period: "/ year",
        isNumeric: true,
      };
    }
  }

  return {
    price: fallbackLabel,
    period: "",
    isNumeric: false,
  };
}

export function resolvePlanCtaHref(plan: BackendPlan): string {
  if (plan.ctaType === "BUSINESS_QUOTE") {
    return "/contact?type=business-quote#business-quote";
  }

  return `/download-installer?plan=${encodeURIComponent(plan.slug)}`;
}

export function getPlanVisuals(plan: BackendPlan) {
  return (
    PLAN_VISUAL_DEFAULTS[plan.slug] ?? {
      color: plan.ctaType === "BUSINESS_QUOTE" ? "#263957" : "#0757E8",
      sideColor: plan.ctaType === "BUSINESS_QUOTE" ? "#14233F" : "#073A9B",
      icon: plan.ctaType === "BUSINESS_QUOTE" ? ("building" as const) : ("shield" as const),
    }
  );
}

export function extractIncludedFeatures(plan: BackendPlan): string[] {
  return plan.features
    .filter((feature) => feature.isIncluded)
    .map((feature) => feature.label);
}

export function mapStandardItem(item: BackendStandard) {
  const localMeta = LOCAL_STANDARD_LOGOS[item.slug] ?? {};

  return {
    name: item.name,
    description: item.description,
    badge: item.badgeLabel,
    logo: item.logoUrl ?? localMeta.logo,
    mark: item.shortCode ?? undefined,
    dark: localMeta.dark,
  };
}

export function mapHeroHeadlineLines(
  setting: BackendSiteSetting | undefined,
  fallback: [string, string, string, string],
): [string, string, string, string] {
  if (
    setting?.metadata &&
    isStringArray(setting.metadata.headlineLines) &&
    setting.metadata.headlineLines.length === 4
  ) {
    return setting.metadata.headlineLines as [string, string, string, string];
  }

  const title = setting?.title?.trim();
  if (!title) {
    return fallback;
  }

  // Default seeded hero title matches the 4-line editorial rhythm
  if (/^stop viruses\.\s*stop scammers\.\s*stay one step ahead\.?$/i.test(title)) {
    return fallback;
  }

  const sentences = title
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (sentences.length >= 4) {
    return [sentences[0], sentences[1], sentences[2], sentences.slice(3).join(" ")];
  }

  const words = title.split(/\s+/).filter(Boolean);
  if (words.length >= 4) {
    const chunk = Math.ceil(words.length / 4);
    return [
      words.slice(0, chunk).join(" "),
      words.slice(chunk, chunk * 2).join(" "),
      words.slice(chunk * 2, chunk * 3).join(" "),
      words.slice(chunk * 3).join(" "),
    ];
  }

  return fallback;
}

export function mapSettingBullets(
  setting: BackendSiteSetting | undefined,
  fallback: string[],
): string[] {
  if (setting?.metadata && isStringArray(setting.metadata.bullets)) {
    return setting.metadata.bullets;
  }
  return fallback;
}

export function mapStatsMetadata(
  setting: BackendSiteSetting | undefined,
  fallback: { value: string; label: string; icon: "clock" | "shield" | "monitor" }[],
) {
  if (!setting?.metadata || !Array.isArray(setting.metadata.stats)) {
    return fallback;
  }

  const icons: ("clock" | "shield" | "monitor")[] = ["clock", "shield", "monitor"];
  const mapped = setting.metadata.stats
    .map((entry, idx) => {
      if (
        isRecord(entry) &&
        typeof entry.value === "string" &&
        typeof entry.label === "string"
      ) {
        return {
          value: entry.value,
          label: entry.label,
          icon: icons[idx % icons.length],
        };
      }
      return null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return mapped.length > 0 ? mapped : fallback;
}

export function resolveSafeHref(url: string | null | undefined, fallback: string): string {
  if (!url) return fallback;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  if (url.startsWith("#")) return fallback;
  return fallback;
}
