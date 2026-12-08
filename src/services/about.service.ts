import { cacheLife } from "next/cache";
import { getContentFromApi, isRecord } from "./contentApi";

export type AboutHeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export type AboutCard = {
  number: string;
  title: string;
  description: string;
};

export type AboutContent = {
  hero: AboutHeroContent;
  introduction: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  focus: {
    eyebrow: string;
    title: string;
    description: string;
    cards: AboutCard[];
  };
  approach: {
    eyebrow: string;
    title: string;
    description: string;
    cards: AboutCard[];
  };
  closing: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

function isAboutCard(value: unknown): value is AboutCard {
  return (
    isRecord(value) &&
    typeof value.number === "string" &&
    typeof value.title === "string" &&
    typeof value.description === "string"
  );
}

function isAboutContent(value: unknown): value is AboutContent {
  if (
    !isRecord(value) ||
    !isRecord(value.hero) ||
    !isRecord(value.hero.primaryCta) ||
    !isRecord(value.hero.secondaryCta) ||
    !isRecord(value.introduction) ||
    !isRecord(value.focus) ||
    !isRecord(value.approach) ||
    !isRecord(value.closing)
  ) {
    return false;
  }

  const isText = (record: Record<string, unknown>, fields: string[]) =>
    fields.every((field) => typeof record[field] === "string");

  return (
    isText(value.hero, ["eyebrow", "title", "description"]) &&
    isText(value.hero.primaryCta, ["label", "href"]) &&
    isText(value.hero.secondaryCta, ["label", "href"]) &&
    isText(value.introduction, ["eyebrow", "title"]) &&
    Array.isArray(value.introduction.paragraphs) &&
    value.introduction.paragraphs.every(
      (paragraph) => typeof paragraph === "string",
    ) &&
    isText(value.focus, ["eyebrow", "title", "description"]) &&
    Array.isArray(value.focus.cards) &&
    value.focus.cards.every(isAboutCard) &&
    isText(value.approach, ["eyebrow", "title", "description"]) &&
    Array.isArray(value.approach.cards) &&
    value.approach.cards.every(isAboutCard) &&
    isText(value.closing, ["title", "description", "ctaLabel", "ctaHref"])
  );
}

export async function getAboutContent(): Promise<AboutContent> {
  "use cache";
  cacheLife("minutes");

  const localContent: AboutContent = {
    hero: {
      eyebrow: "ABOUT THE NEXBIT",
      title: "Modern Windows security built without bloat.",
      description:
        "The Nexbit builds fast, reliable antivirus and anti-scam software for everyday Windows users and growing businesses—combining real-time threat detection with clear, honest protection.",
      primaryCta: {
        label: "Explore the Product",
        href: "/products",
      },
      secondaryCta: {
        label: "Discover Features",
        href: "/features",
      },
    },

    introduction: {
      eyebrow: "OUR MISSION",
      title: "Serious malware defense that stays out of your way.",
      paragraphs: [
        "Most traditional antivirus suites slow down startups, flood your screen with upsells, and still miss the social-engineering scams targeting everyday users today. We built The Nexbit to solve both problems in one lightweight Windows application.",
        "Our security engine pairs local threat signatures with millisecond cloud hash verification, blocking viruses, zero-day ransomware, and phishing websites while keeping memory usage low.",
        "Beyond files and links, The Nexbit also guards against live remote-access tech-support scams—pausing unauthorized AnyDesk or TeamViewer sessions and alerting trusted family members before damage happens.",
      ],
    },

    focus: {
      eyebrow: "WHAT WE PROTECT",
      title: "Six core pillars inside one unified suite.",
      description:
        "Every layer works together automatically so you never have to juggle separate utilities.",
      cards: [
        {
          number: "01",
          title: "Real-Time Malware Defense",
          description:
            "Continuous background monitoring detects and quarantines trojans, spyware, worms, and suspicious scripts in real time.",
        },
        {
          number: "02",
          title: "Ransomware Folder Vault",
          description:
            "Isolates Documents, Pictures, and Desktop folders so unauthorized apps cannot encrypt or tamper with your personal files.",
        },
        {
          number: "03",
          title: "Web & Phishing Shield",
          description:
            "Inspects links before pages load to block spoofed banking portals, deceptive downloads, and malicious redirects.",
        },
        {
          number: "04",
          title: "Remote-Access Scam Guard",
          description:
            "Detects unexpected incoming remote-control requests and sends optional SMS alerts to a trusted family contact.",
        },
        {
          number: "05",
          title: "Privacy & Trace Cleanup",
          description:
            "Wipes browser tracking cookies, clears junk caches, and permanently shreds sensitive files when you need them gone.",
        },
        {
          number: "06",
          title: "Central Business Console",
          description:
            "Lets IT teams monitor office PCs, schedule scans, and manage endpoint seats from a single web dashboard.",
        },
      ],
    },

    approach: {
      eyebrow: "OUR ENGINEERING PRINCIPLES",
      title: "Security should earn trust through transparency.",
      description:
        "Every design choice in The Nexbit follows four core commitments to performance and user privacy.",
      cards: [
        {
          number: "01",
          title: "Zero-Upload Cloud Privacy",
          description:
            "Cloud lookups transmit only cryptographic file fingerprints—your personal documents never leave your PC.",
        },
        {
          number: "02",
          title: "Lightweight Footprint",
          description:
            "Intelligent idle-time scheduling keeps CPU and memory overhead minimal during work, browsing, and gaming.",
        },
        {
          number: "03",
          title: "Transparent Pricing",
          description:
            "Clear annual plans with a full-featured 10-day free trial and a 30-day money-back guarantee.",
        },
        {
          number: "04",
          title: "Human-First Support",
          description:
            "Plain-English security alerts and direct access to real support specialists whenever you need help.",
        },
      ],
    },

    closing: {
      title: "Experience cleaner, smarter PC protection.",
      description:
        "Download The Nexbit today and start your 10-day free trial on Windows 10 or Windows 11.",
      ctaLabel: "Download Free Trial",
      ctaHref: "/download-installer",
    },
  };

  return getContentFromApi("/api/site/about", localContent, isAboutContent);
}
