import { cacheLife } from "next/cache";
import { fetchBackendPublic, isRecord, isStringArray } from "./contentApi";
import {
  extractIncludedFeatures,
  formatCurrencyPrice,
  resolvePlanCtaHref,
  type BackendFaq,
  type BackendPlan,
} from "./backendMappers";

export type PricingPlanTier = {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  price: string;
  period: string;
  monthlyEquivalent: string;
  deviceLimit: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: string[];
};

export type PricingComparisonRow = {
  label: string;
  antivirus: string;
  totalSecurity: string;
  business: string;
};

export type PricingContent = {
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trialNote: string;
    cardEyebrow: string;
    cardTitle: string;
    trialBadge: string;
    trialDuration: string;
    trialSummary: string;
    trialBullets: string[];
    cardFootnote: string;
  };
  plansSection: {
    eyebrow: string;
    title: string;
    description: string;
    tiers: PricingPlanTier[];
    guaranteeBanner: string;
  };
  comparison: {
    eyebrow: string;
    title: string;
    description: string;
    rows: PricingComparisonRow[];
    footnote: string;
  };
  checklist: {
    eyebrow: string;
    title: string;
    description: string;
    items: {
      icon: "laptop" | "shield" | "file";
      title: string;
      description: string;
    }[];
    helpCardTitle: string;
    helpCardDescription: string;
  };
  faqs: {
    eyebrow: string;
    title: string;
    description: string;
    items: { question: string; answer: string }[];
  };
  closing: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

function isPricingContent(value: unknown): value is PricingContent {
  if (
    !isRecord(value) ||
    !isRecord(value.hero) ||
    !isRecord(value.plansSection) ||
    !isRecord(value.comparison) ||
    !isRecord(value.checklist) ||
    !isRecord(value.faqs) ||
    !isRecord(value.closing)
  ) {
    return false;
  }

  return (
    typeof value.hero.badge === "string" &&
    isStringArray(value.hero.trialBullets) &&
    Array.isArray(value.plansSection.tiers) &&
    Array.isArray(value.comparison.rows) &&
    Array.isArray(value.faqs.items)
  );
}

const localPricingContent: PricingContent = {
  hero: {
    badge: "Simple, transparent plans",
    titlePrefix: "Find the right protection for your",
    titleHighlight: "digital life.",
    description:
      "Start with a full-featured 10-day free trial—no credit card required—and pick the annual plan that matches your home PCs or office workstations.",
    primaryCta: { label: "Start 10-Day Free Trial", href: "/download-installer" },
    secondaryCta: { label: "Request Business Quote", href: "/contact" },
    trialNote:
      "Every subscription includes a 30-day money-back guarantee and automatic threat updates.",
    cardEyebrow: "THE NEXBIT",
    cardTitle: "Protection starts here",
    trialBadge: "FREE TRIAL",
    trialDuration: "10 Days",
    trialSummary:
      "Test real-time malware blocking, ransomware protection, and scam defense free.",
    trialBullets: [
      "Full Total Security feature access",
      "No credit card needed to start",
      "Upgrade seamlessly inside the desktop app",
    ],
    cardFootnote:
      "Compatible with Windows 10 & Windows 11 (64-bit).",
  },
  plansSection: {
    eyebrow: "Plans & Pricing",
    title: "Protection tailored to your devices",
    description:
      "Choose single-PC antivirus essentials, complete multi-device family protection, or centralized business endpoint security.",
    tiers: [
      {
        id: "antivirus",
        name: "Antivirus",
        tagline: "Essential defense for one Windows PC",
        price: "$29.99",
        period: "/ year",
        monthlyEquivalent: "$2.50 / month billed annually",
        deviceLimit: "1 Windows PC",
        ctaLabel: "Start Free Trial",
        ctaHref: "/download-installer",
        features: [
          "Real-time malware & virus shield",
          "Web & phishing URL protection",
          "Ransomware folder guard",
          "Automatic USB drive scanning",
          "24/7 email support",
        ],
      },
      {
        id: "total-security",
        name: "Total Security",
        tagline: "Complete virus, scam & privacy suite for families",
        badge: "Most Popular",
        price: "$49.99",
        period: "/ year",
        monthlyEquivalent: "$4.17 / month billed annually",
        deviceLimit: "Up to 5 Windows PCs",
        ctaLabel: "Start Free Trial",
        ctaHref: "/download-installer",
        highlighted: true,
        features: [
          "Everything in Antivirus",
          "Remote-access scam blocker (AnyDesk/TeamViewer)",
          "Instant SMS scam alerts to a family contact",
          "Junk cleaner, startup optimizer & file shredder",
          "Priority phone & live chat support",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "Centralized endpoint security for offices & teams",
        price: "$129.99",
        period: "/ year",
        monthlyEquivalent: "Covers 5 workstations · Volume pricing available",
        deviceLimit: "5+ Workstations",
        ctaLabel: "Request a Quote",
        ctaHref: "/contact",
        features: [
          "Everything in Total Security",
          "Centralized web admin console",
          "Remote scan scheduling & seat transfers",
          "Tamper-proof locked security policies",
          "Dedicated business account support",
        ],
      },
    ],
    guaranteeBanner:
      "All paid subscriptions include a 30-day unconditional money-back guarantee, hourly cloud threat updates, and instant license activation inside The Nexbit desktop app.",
  },
  comparison: {
    eyebrow: "Compare Plans",
    title: "Side-by-side feature comparison",
    description:
      "See exactly what is included in Antivirus, Total Security, and Business plans.",
    rows: [
      {
        label: "Annual price",
        antivirus: "$29.99 / yr",
        totalSecurity: "$49.99 / yr",
        business: "From $129.99 / yr",
      },
      {
        label: "Devices covered",
        antivirus: "1 PC",
        totalSecurity: "Up to 5 PCs",
        business: "5 to 500+ PCs",
      },
      {
        label: "Real-time antivirus & web shield",
        antivirus: "Included",
        totalSecurity: "Included",
        business: "Included",
      },
      {
        label: "Ransomware folder protection",
        antivirus: "Included",
        totalSecurity: "Included",
        business: "Included",
      },
      {
        label: "Remote-access scam & SMS alerts",
        antivirus: "—",
        totalSecurity: "Included",
        business: "Included",
      },
      {
        label: "PC cleanup & privacy shredder",
        antivirus: "—",
        totalSecurity: "Included",
        business: "Included",
      },
      {
        label: "Central admin console & policy locks",
        antivirus: "—",
        totalSecurity: "—",
        business: "Included",
      },
      {
        label: "Customer support",
        antivirus: "Email",
        totalSecurity: "Priority Phone & Chat",
        business: "Dedicated SLA",
      },
    ],
    footnote:
      "Prices shown in USD. Custom multi-year and volume discounts are available for teams of 10 or more seats.",
  },
  checklist: {
    eyebrow: "Before You Choose",
    title: "Everything you need for a smooth setup",
    description:
      "Whether you are protecting a personal laptop or equipping a small office, every license activates in under a minute.",
    items: [
      {
        icon: "laptop",
        title: "Windows 10 & 11 compatibility",
        description:
          "Lightweight 64-bit native installer designed for desktops, laptops, and office workstations.",
      },
      {
        icon: "shield",
        title: "Instant license activation",
        description:
          "Enter your product key directly inside the desktop application to unlock your plan immediately.",
      },
      {
        icon: "file",
        title: "Flexible renewal & cancellation",
        description:
          "Manage renewals at any time with transparent annual billing and a 30-day money-back guarantee.",
      },
    ],
    helpCardTitle: "Need a custom seat count?",
    helpCardDescription:
      "Talk to our team for volume pricing, multi-office licensing, or help picking the right protection level.",
  },
  faqs: {
    eyebrow: "Pricing FAQs",
    title: "Common questions about plans & billing",
    description:
      "Answers about our 10-day free trial, multi-device licensing, and renewals.",
    items: [
      {
        question: "Do I need a credit card for the 10-day free trial?",
        answer:
          "No. Download the installer, launch The Nexbit on your PC, and start your 10-day trial immediately without entering payment details.",
      },
      {
        question: "What happens when the 10-day trial ends?",
        answer:
          "You can enter an activation key inside the desktop app to continue uninterrupted protection, or let the trial expire with zero automatic charges.",
      },
      {
        question: "Can I upgrade from 1 PC to 5 PCs later?",
        answer:
          "Yes. You can upgrade from Antivirus to Total Security or add seats to a Business license at any time by contacting our team or upgrading through your license portal.",
      },
      {
        question: "Is there a money-back guarantee?",
        answer:
          "Yes. Every paid annual subscription is covered by a 30-day full money-back guarantee from the date of purchase.",
      },
      {
        question: "How do businesses manage multiple workstations?",
        answer:
          "The Business plan includes a web-based admin console where IT or office managers can view endpoint status, push scans, lock policies, and reassign seats remotely.",
      },
    ],
  },
  closing: {
    title: "Start protecting your PC in minutes.",
    description:
      "Download The Nexbit now and enjoy 10 days of complete protection completely free.",
    ctaLabel: "Visit Download Center",
    ctaHref: "/download-installer",
  },
};

export async function getPricingContent(): Promise<PricingContent> {
  "use cache";
  cacheLife("minutes");

  const [plans, faqs] = await Promise.all([
    fetchBackendPublic<BackendPlan[]>("/plans"),
    fetchBackendPublic<BackendFaq[]>("/faqs?category=plans"),
  ]);

  if (!plans && !faqs) {
    return localPricingContent;
  }

  const tiers: PricingPlanTier[] =
    Array.isArray(plans) && plans.length > 0
      ? plans.map((plan) => {
          const { price, period } = formatCurrencyPrice(
            plan.priceAmount,
            plan.currency,
            plan.pricingLabel,
          );
          return {
            id: plan.slug,
            name: plan.name,
            tagline: plan.tagline,
            badge: plan.badgeText ?? undefined,
            price,
            period,
            monthlyEquivalent: plan.pricingSubLabel ?? plan.pricingLabel,
            deviceLimit: plan.deviceLimitLabel,
            ctaLabel: plan.ctaLabel,
            ctaHref: resolvePlanCtaHref(plan),
            highlighted: plan.isFeatured,
            features: extractIncludedFeatures(plan),
          };
        })
      : localPricingContent.plansSection.tiers;

  const faqItems =
    Array.isArray(faqs) && faqs.length > 0
      ? faqs.map((item) => ({ question: item.question, answer: item.answer }))
      : localPricingContent.faqs.items;

  const merged: PricingContent = {
    ...localPricingContent,
    plansSection: {
      ...localPricingContent.plansSection,
      tiers,
    },
    faqs: {
      ...localPricingContent.faqs,
      items: faqItems,
    },
  };

  if (!isPricingContent(merged)) {
    throw new Error("The pricing content response from the backend is invalid.");
  }

  return merged;
}
