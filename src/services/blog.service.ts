import { cacheLife } from "next/cache";
import {
  getContentFromApi,
  getOptionalContentFromApi,
  isRecord,
} from "./contentApi";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  readingTime: string;
  sections: BlogSection[];
};

function isBlogPost(value: unknown): value is BlogPost {
  if (!isRecord(value) || !Array.isArray(value.sections)) return false;

  return (
    ["slug", "title", "category", "summary", "readingTime"].every(
      (field) => typeof value[field] === "string",
    ) &&
    typeof value.slug === "string" &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) &&
    value.sections.every(
      (section) =>
        isRecord(section) &&
        typeof section.heading === "string" &&
        Array.isArray(section.paragraphs) &&
        section.paragraphs.every((paragraph) => typeof paragraph === "string") &&
        (section.bullets === undefined ||
          (Array.isArray(section.bullets) &&
            section.bullets.every((bullet) => typeof bullet === "string"))),
    )
  );
}

function isBlogPostList(value: unknown): value is BlogPost[] {
  return Array.isArray(value) && value.every(isBlogPost);
}

const localBlogPosts: BlogPost[] = [
  {
    slug: "recognize-remote-access-scams",
    title: "How to recognize an unexpected remote-access request",
    category: "Online safety",
    summary:
      "Learn practical ways to respond when an unexpected caller or message asks to access your computer.",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Pause before granting access",
        paragraphs: [
          "A message or call that you did not initiate should not be enough reason to install remote-access software or share control of your device. Scammers may impersonate a company or claim that urgent action is needed.",
          "End the conversation and verify the request using contact details you find independently, such as those on the organization's official website or a statement you already trust.",
        ],
      },
      {
        heading: "Protect your accounts and device",
        paragraphs: [
          "Never share passwords, one-time codes, payment details or recovery codes with an unsolicited caller. Do not follow instructions to disable security tools or install software from an unfamiliar link.",
        ],
        bullets: [
          "Do not grant remote access to someone you cannot independently verify.",
          "If you already allowed access, disconnect the device from the network and seek trusted technical help.",
          "Change affected passwords from a separate, trusted device and contact your financial provider if payment information was exposed.",
        ],
      },
      {
        heading: "When in doubt, verify independently",
        paragraphs: [
          "Legitimate support can be contacted through official channels you locate yourself. Take time to verify the identity and purpose of any support request before acting.",
        ],
      },
    ],
  },
  {
    slug: "download-software-safely",
    title: "A safer checklist for downloading desktop software",
    category: "Device security",
    summary:
      "Use a few checks to reduce the risk of installing an altered or unexpected application.",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Start at an official source",
        paragraphs: [
          "Navigate to the software publisher's official website yourself instead of relying on an unsolicited link, pop-up or third-party download mirror. Confirm the domain carefully before downloading.",
        ],
      },
      {
        heading: "Review the release information",
        paragraphs: [
          "Before opening an installer, check that its product name, version and supported operating system match the information published by the software provider. A missing or unverified release detail is a reason to wait and confirm.",
        ],
        bullets: [
          "Keep your operating system and browser up to date.",
          "Do not disable security protections to make an unfamiliar installer run.",
          "If a publisher provides a signature or checksum, verify it using the publisher's documented instructions.",
        ],
      },
      {
        heading: "Use the installer intentionally",
        paragraphs: [
          "Read each installation prompt and decline optional software you do not recognize or want. If anything about the source or installer looks unexpected, stop and contact the publisher through its official website.",
        ],
      },
    ],
  },
  {
    slug: "keep-windows-devices-updated",
    title: "Why keeping your Windows device updated matters",
    category: "Security basics",
    summary:
      "Understand how routine updates, backups and careful account habits support a more resilient device.",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Install updates from trusted settings",
        paragraphs: [
          "Operating-system and application updates can include security fixes. Use the update controls built into Windows and the software provider's official update process, rather than unexpected pop-ups that ask you to download a patch.",
        ],
      },
      {
        heading: "Keep a recovery plan",
        paragraphs: [
          "A current backup helps you recover important files after device failure, accidental deletion or a security incident. Choose a backup method appropriate for your needs and periodically check that important files can be restored.",
        ],
      },
      {
        heading: "Build simple protective habits",
        paragraphs: [
          "Use unique passwords, enable multi-factor authentication where available, and be cautious with unexpected attachments and links. These everyday steps complement device updates and a backup plan.",
        ],
      },
    ],
  },
];

export async function getBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");

  return getContentFromApi("/api/site/blog", localBlogPosts, isBlogPostList);
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife("minutes");

  const localPost = localBlogPosts.find((post) => post.slug === slug) ?? null;
  const post = await getOptionalContentFromApi(
    `/api/site/blog/${encodeURIComponent(slug)}`,
    localPost,
    isBlogPost,
  );

  if (post && post.slug !== slug) {
    throw new Error("The requested blog article does not match its URL.");
  }

  return post;
}
