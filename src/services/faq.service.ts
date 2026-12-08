import { cacheLife } from "next/cache";
import { fetchBackendPublic, isRecord } from "./contentApi";
import type { BackendFaq } from "./backendMappers";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqContent = {
  eyebrow: string;
  title: string;
  description: string;
  items: FaqItem[];
};

const localFaqContent: FaqContent = {
  eyebrow: "HELP & INFORMATION",
  title: "Frequently asked questions",
  description:
    "Everything you need to know about The Nexbit Antivirus, our 10-day free trial, supported Windows systems, and subscription plans.",
  items: [
    {
      id: "what-is-the-nexbit",
      question: "What is The Nexbit Antivirus?",
      answer:
        "The Nexbit is a lightweight Windows security suite offering real-time malware scanning, ransomware folder protection, phishing web defense, PC tune-up tools, and remote-access scam blocking in one clean application.",
    },
    {
      id: "where-download",
      question: "Where can I download the desktop application?",
      answer:
        "Visit our official Download Center to get the latest signed 64-bit Windows installer along with release notes, system requirements, and SHA-256 verification.",
    },
    {
      id: "trial-period",
      question: "How does the 10-day free trial work?",
      answer:
        "Install The Nexbit on your PC and activate the 10-day free trial directly inside the app with no credit card required. You get full access to Total Security features before deciding on a plan.",
    },
    {
      id: "system-requirements",
      question: "What are the system requirements?",
      answer:
        "The Nexbit supports Windows 10 and Windows 11 (64-bit) with at least a 2 GHz dual-core processor, 4 GB RAM, and 1.2 GB of free disk space.",
    },
    {
      id: "paid-plans",
      question: "What protection plans are available?",
      answer:
        "We offer Antivirus ($29.99/yr for 1 PC), Total Security ($49.99/yr for up to 5 PCs with anti-scam shield and cleanup tools), and Business ($129.99/yr for 5+ workstations with centralized management).",
    },
    {
      id: "remote-scam-shield",
      question: "How does the remote-access scam shield protect me?",
      answer:
        "If an unknown caller tries to connect via AnyDesk or TeamViewer, The Nexbit automatically pauses the session, warns you on screen, and can send an instant SMS alert to a trusted family member.",
    },
    {
      id: "support-contact",
      question: "How can I contact The Nexbit support team?",
      answer:
        "Visit our Contact page to reach our technical support or licensing team for installation help, threat questions, or custom business quotes.",
    },
  ],
};

function isFaqContent(value: unknown): value is FaqContent {
  if (!isRecord(value) || !Array.isArray(value.items)) return false;

  return (
    ["eyebrow", "title", "description"].every(
      (field) => typeof value[field] === "string",
    ) &&
    value.items.every(
      (item) =>
        isRecord(item) &&
        typeof item.id === "string" &&
        typeof item.question === "string" &&
        typeof item.answer === "string",
    )
  );
}

export async function getFaqContent(): Promise<FaqContent> {
  "use cache";
  cacheLife("minutes");

  const faqs = await fetchBackendPublic<BackendFaq[]>("/faqs");
  if (!faqs) {
    return localFaqContent;
  }

  const merged: FaqContent = {
    ...localFaqContent,
    items:
      faqs.length > 0
        ? faqs.map((item) => ({
            id: item.id,
            question: item.question,
            answer: item.answer,
          }))
        : localFaqContent.items,
  };

  if (!isFaqContent(merged)) {
    throw new Error("The FAQ content response from /api/v1/public/faqs is invalid.");
  }

  return merged;
}
