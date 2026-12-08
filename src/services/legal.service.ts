import { cacheLife } from "next/cache";
import { getContentFromApi, isRecord, isStringArray } from "./contentApi";

export const legalPageSlugs = [
  "privacy-policy",
  "terms",
  "eula",
  "cookie-policy",
  "download-disclaimer",
] as const;

export type LegalPageSlug = (typeof legalPageSlugs)[number];

export type LegalContent = {
  slug: LegalPageSlug;
  title: string;
  status: "pending" | "published";
  lastReviewed: string | null;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

function isLegalContent(value: unknown): value is LegalContent {
  if (!isRecord(value) || !Array.isArray(value.sections)) return false;

  return (
    legalPageSlugs.some((slug) => slug === value.slug) &&
    typeof value.title === "string" &&
    (value.status === "pending" || value.status === "published") &&
    (value.lastReviewed === null || typeof value.lastReviewed === "string") &&
    (value.status === "pending" ||
      (typeof value.lastReviewed === "string" && value.sections.length > 0)) &&
    value.sections.every(
      (section) =>
        isRecord(section) &&
        typeof section.heading === "string" &&
        isStringArray(section.paragraphs),
    )
  );
}

const localLegalContentBySlug: Record<
  LegalPageSlug,
  Omit<LegalContent, "slug">
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    status: "published",
    lastReviewed: "December 2026",
    sections: [
      {
        heading: "1. Information we collect",
        paragraphs: [
          "The Nexbit collects only the information needed to deliver reliable antivirus protection, manage software licenses, and respond to support enquiries. When you submit a contact request on our website, we process the name, email address, phone number (if provided), and message you choose to send.",
          "When using The Nexbit desktop application, cloud threat lookups transmit cryptographic file hashes (SHA-256), suspicious URLs, and anonymized telemetry rather than your personal documents or photos.",
        ],
      },
      {
        heading: "2. How we use information",
        paragraphs: [
          "We use collected data to detect emerging malware and phishing threats, validate trial or subscription licenses, deliver optional SMS alerts to designated family contacts, and provide technical support.",
          "We never sell personal data, browsing history, or device telemetry to third-party advertisers or data brokers.",
        ],
      },
      {
        heading: "3. Data retention & security",
        paragraphs: [
          "License and support records are retained only as long as necessary to maintain your active subscription or comply with legal obligations. All communication between our desktop client, website, and cloud servers is encrypted in transit via TLS.",
        ],
      },
      {
        heading: "4. Your choices & contact",
        paragraphs: [
          "You may request access to, correction of, or deletion of your contact or licensing details at any time through our Contact page.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    status: "published",
    lastReviewed: "December 2026",
    sections: [
      {
        heading: "1. Acceptance of terms",
        paragraphs: [
          "By accessing The Nexbit website or downloading our software, you agree to comply with these Terms & Conditions and all applicable laws.",
        ],
      },
      {
        heading: "2. Trials, subscriptions & refunds",
        paragraphs: [
          "New installations qualify for a 10-day free trial. Paid annual subscriptions (Antivirus, Total Security, and Business) cover the specified number of Windows devices for 12 months and include a 30-day money-back guarantee from the date of purchase.",
        ],
      },
      {
        heading: "3. Acceptable use",
        paragraphs: [
          "You agree not to reverse-engineer, redistribute, resell, or attempt to interfere with The Nexbit software, cloud threat lookup endpoints, or licensing infrastructure.",
        ],
      },
      {
        heading: "4. Limitation of liability",
        paragraphs: [
          "While The Nexbit uses multi-layer signature, behavioral, and anti-scam protections, no security software can guarantee 100% immunity against every emerging threat. To the maximum extent permitted by law, The Nexbit is not liable for indirect or consequential damages.",
        ],
      },
    ],
  },
  eula: {
    title: "End User License Agreement",
    status: "published",
    lastReviewed: "December 2026",
    sections: [
      {
        heading: "1. License grant",
        paragraphs: [
          "Subject to your active trial or paid subscription, The Nexbit grants you a non-exclusive, non-transferable license to install and run The Nexbit desktop security software on the number of Windows devices permitted by your plan.",
        ],
      },
      {
        heading: "2. Automatic updates",
        paragraphs: [
          "To keep protection effective against new viruses, ransomware, and phishing domains, the software automatically downloads virus definitions and application updates during your active license period.",
        ],
      },
      {
        heading: "3. Restrictions",
        paragraphs: [
          "You may not share single-user activation keys beyond your licensed device limit, bypass trial timers, or decompile any component of the desktop client.",
        ],
      },
      {
        heading: "4. Term & termination",
        paragraphs: [
          "Your license remains active for the duration of your 10-day trial or annual subscription term. Uninstalling the software or allowing a subscription to expire terminates the active license.",
        ],
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    status: "published",
    lastReviewed: "December 2026",
    sections: [
      {
        heading: "1. What cookies are",
        paragraphs: [
          "Cookies are small text files stored by your browser to keep websites functioning reliably and remember preferences across visits.",
        ],
      },
      {
        heading: "2. Essential cookies",
        paragraphs: [
          "The Nexbit website uses strictly necessary cookies and session storage only when required for form security, navigation state, and reliable page delivery.",
        ],
      },
      {
        heading: "3. Managing cookies",
        paragraphs: [
          "You can clear or block cookies at any time through your browser settings. Disabling essential browser storage may affect interactive tools such as form submissions.",
        ],
      },
    ],
  },
  "download-disclaimer": {
    title: "Software Download Disclaimer",
    status: "published",
    lastReviewed: "December 2026",
    sections: [
      {
        heading: "1. Official distribution source",
        paragraphs: [
          "Always download The Nexbit desktop installers exclusively from the official Download Center on thenexbit.com. Installers hosted on third-party mirrors or file-sharing sites may be outdated or tampered with.",
        ],
      },
      {
        heading: "2. Integrity verification",
        paragraphs: [
          "Each official release published in our Download Center includes its version number, file size, and SHA-256 cryptographic checksum so you can verify file integrity before installation.",
        ],
      },
      {
        heading: "3. System compatibility",
        paragraphs: [
          "The Nexbit desktop application is built for 64-bit Windows 10 and Windows 11. Remove conflicting third-party real-time antivirus programs prior to installation to maintain system stability.",
        ],
      },
    ],
  },
};

export async function getLegalContent(
  slug: LegalPageSlug,
): Promise<LegalContent> {
  "use cache";
  cacheLife("minutes");

  const localContent: LegalContent = {
    slug,
    ...localLegalContentBySlug[slug],
  };

  return getContentFromApi(
    `/api/site/legal/${slug}`,
    localContent,
    isLegalContent,
  );
}
