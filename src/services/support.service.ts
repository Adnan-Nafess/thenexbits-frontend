import { cacheLife } from "next/cache";
import { getContentFromApi, isRecord } from "./contentApi";

export type SupportTopic = {
  title: string;
  description: string;
  href: string;
};

export type SupportContent = {
  eyebrow: string;
  title: string;
  description: string;
  topics: SupportTopic[];
  notice: string;
};

const localSupportContent: SupportContent = {
  eyebrow: "HELP & SUPPORT",
  title: "How can we help protect your PC?",
  description:
    "Browse setup guides, troubleshooting steps, and licensing answers, or send a direct message to our Windows security team.",
  topics: [
    {
      title: "Product & plan overview",
      description:
        "Compare Antivirus, Total Security, and Business plans or explore what each security module protects.",
      href: "/products",
    },
    {
      title: "Download & installation",
      description:
        "Get the official 64-bit Windows installer, check SHA-256 details, and verify system requirements.",
      href: "/download-installer",
    },
    {
      title: "Frequently asked questions",
      description:
        "Quick answers about our 10-day free trial, multi-device licensing, and remote-scam defense.",
      href: "/faq",
    },
    {
      title: "Step-by-step setup guide",
      description:
        "Walk through installation, trial key activation, and running your first Smart Scan.",
      href: "/how-it-works",
    },
  ],
  notice:
    "Need help with activation, false-positive file checks, or multi-seat business licensing? Reach our team anytime via the Contact page—typical response within one business day.",
};

function isSupportContent(value: unknown): value is SupportContent {
  if (!isRecord(value) || !Array.isArray(value.topics)) return false;

  return (
    ["eyebrow", "title", "description", "notice"].every(
      (field) => typeof value[field] === "string",
    ) &&
    value.topics.every(
      (topic) =>
        isRecord(topic) &&
        typeof topic.title === "string" &&
        typeof topic.description === "string" &&
        typeof topic.href === "string" &&
        topic.href.startsWith("/") &&
        !topic.href.startsWith("//"),
    )
  );
}

export async function getSupportContent(): Promise<SupportContent> {
  "use cache";
  cacheLife("minutes");

  return getContentFromApi(
    "/api/site/support",
    localSupportContent,
    isSupportContent,
  );
}
