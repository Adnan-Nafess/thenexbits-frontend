import { cacheLife } from "next/cache";
import { getContentFromApi, isRecord, isStringArray } from "./contentApi";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  detail: string;
  status: "website" | "desktop";
};

export type HowItWorksContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  introduction: {
    title: string;
    description: string;
  };
  steps: ProcessStep[];
  activationNotice: {
    title: string;
    description: string;
  };
  preparation: {
    title: string;
    description: string;
    items: string[];
  };
  closing: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

function isHowItWorksContent(value: unknown): value is HowItWorksContent {
  if (
    !isRecord(value) ||
    !isRecord(value.hero) ||
    !isRecord(value.introduction) ||
    !Array.isArray(value.steps) ||
    !isRecord(value.activationNotice) ||
    !isRecord(value.preparation) ||
    !isRecord(value.closing)
  ) {
    return false;
  }

  const isText = (record: Record<string, unknown>, fields: string[]) =>
    fields.every((field) => typeof record[field] === "string");

  return (
    isText(value.hero, ["eyebrow", "title", "description"]) &&
    isText(value.introduction, ["title", "description"]) &&
    value.steps.every(
      (step) =>
        isRecord(step) &&
        isText(step, ["number", "title", "description", "detail"]) &&
        (step.status === "website" || step.status === "desktop"),
    ) &&
    isText(value.activationNotice, ["title", "description"]) &&
    isText(value.preparation, ["title", "description"]) &&
    isStringArray(value.preparation.items) &&
    isText(value.closing, ["title", "description", "ctaLabel", "ctaHref"])
  );
}

export async function getHowItWorksContent(): Promise<HowItWorksContent> {
  "use cache";
  cacheLife("minutes");

  const localContent: HowItWorksContent = {
    hero: {
      eyebrow: "HOW IT WORKS",
      title: "Protected in under two minutes, step by step.",
      description:
        "From downloading the lightweight Windows installer to activating your 10-day free trial and running your first smart scan, getting started with The Nexbit takes just a few clicks.",
    },

    introduction: {
      title: "Simple setup, automatic defense.",
      description:
        "Once installed, The Nexbit runs silently in the background—updating threat signatures hourly, guarding personal folders against ransomware, and inspecting downloads and links in real time.",
    },

    steps: [
      {
        number: "01",
        title: "Visit the Download Center",
        description:
          "Download the official 64-bit Windows installer directly from The Nexbit Download Center.",
        detail:
          "Confirm your PC runs Windows 10 or Windows 11 with at least 1.2 GB of free disk space.",
        status: "website",
      },
      {
        number: "02",
        title: "Run the Windows installer",
        description:
          "Open TheNexbit-Setup-x64.exe and approve the Windows UAC prompt to begin installation.",
        detail:
          "Setup completes in under 60 seconds without requiring a system reboot.",
        status: "desktop",
      },
      {
        number: "03",
        title: "Launch The Nexbit dashboard",
        description:
          "Open the application from your desktop or system tray to access the onboarding screen.",
        detail:
          "Real-time antivirus and web protection initialize automatically during first launch.",
        status: "desktop",
      },
      {
        number: "04",
        title: "Enter your name & email",
        description:
          "Provide your email address inside the app to register your 10-day free trial.",
        detail:
          "No credit card or payment information is required to start the trial.",
        status: "desktop",
      },
      {
        number: "05",
        title: "Receive your trial activation key",
        description:
          "Our licensing service generates your unique 10-day trial key and delivers it straight to your inbox.",
        detail:
          "Check your inbox (or spam folder) if your confirmation email takes more than a minute.",
        status: "desktop",
      },
      {
        number: "06",
        title: "Activate your protection",
        description:
          "Paste the activation key into the desktop app to unlock all Total Security modules.",
        detail:
          "Includes Ransomware Shield, Anti-Scam Remote Blocker, and PC Privacy Cleanup.",
        status: "desktop",
      },
      {
        number: "07",
        title: "Run your first Smart Scan",
        description:
          "Let The Nexbit audit your memory, startup programs, and critical folders in one quick pass.",
        detail:
          "After the initial check, background protection keeps your PC guarded 24/7.",
        status: "desktop",
      },
    ],

    activationNotice: {
      title: "Already have a license key?",
      description:
        "If you purchased an Antivirus, Total Security, or Business subscription, skip the trial step and enter your product key directly inside the Activation screen of The Nexbit desktop app.",
    },

    preparation: {
      title: "Quick pre-install checklist",
      description:
        "Follow these quick tips to ensure a clean, conflict-free installation on your Windows PC.",
      items: [
        "Download only from the official The Nexbit Download Center.",
        "Confirm your PC runs Windows 10 or Windows 11 (64-bit).",
        "Remove any old or expired third-party antivirus suites first.",
        "Keep an active internet connection for initial cloud signature sync.",
        "Have a family member's phone number handy if enabling SMS scam alerts.",
      ],
    },

    closing: {
      title: "Ready to protect your PC?",
      description:
        "Download The Nexbit now and start your full-featured 10-day free trial—no card required.",
      ctaLabel: "Go to Download Center",
      ctaHref: "/download-installer",
    },
  };

  return getContentFromApi(
    "/api/site/how-it-works",
    localContent,
    isHowItWorksContent,
  );
}
