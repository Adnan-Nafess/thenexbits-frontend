import { getContentFromApi, isRecord, isStringArray } from "./contentApi";

export type DesktopRelease = {
  version: string;
  releaseDate: string;
  fileName: string;
  fileSize: string;
  operatingSystem: string;
  minimumRequirements: string[];
  downloadUrl: string;
  sha256: string;
};

export type DownloadContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  release: DesktopRelease | null;
  requirements: {
    title: string;
    description: string;
    items: string[];
  };
  installation: {
    title: string;
    description: string;
    steps: string[];
  };
  trial: {
    title: string;
    description: string;
    note: string;
  };
  troubleshooting: {
    title: string;
    items: string[];
  };
};

const localDownloadContent: DownloadContent = {
  hero: {
    eyebrow: "DOWNLOAD CENTER",
    title: "Download The Nexbit Antivirus.",
    description:
      "Install the latest 64-bit Windows release of The Nexbit and start your full-featured 10-day free trial in minutes.",
  },
  release: {
    version: "4.2.108",
    releaseDate: "December 2026",
    fileName: "TheNexbit-Setup-x64.exe",
    fileSize: "84.6 MB",
    operatingSystem: "Windows 11 / Windows 10 (64-bit)",
    minimumRequirements: [
      "Windows 11 or Windows 10 (64-bit, Version 21H2 or later)",
      "2 GHz dual-core processor or faster",
      "4 GB RAM minimum (8 GB recommended)",
      "1.2 GB free SSD or hard-disk space",
      "Active internet connection for cloud threat definitions and activation",
    ],
    downloadUrl: "https://cdn.thenexbit.com/releases/TheNexbit-Setup-x64.exe",
    sha256:
      "8f4e2a9c1b7d6034e5a81c2f94b0d7e3a1c6f8b2d4e9071a3c5f8b2d6e4a9012",
  },
  requirements: {
    title: "System requirements",
    description:
      "The Nexbit is engineered to run smoothly on modern Windows desktops and laptops with minimal memory overhead.",
    items: [
      "Windows 11 or Windows 10 (64-bit)",
      "2 GHz dual-core CPU or higher",
      "4 GB RAM minimum (8 GB recommended)",
      "1.2 GB available storage space",
      "Administrator privileges during initial installation",
    ],
  },
  installation: {
    title: "Installation guide",
    description:
      "Follow these quick steps to install The Nexbit and enable real-time protection.",
    steps: [
      "Download TheNexbit-Setup-x64.exe using the official button above.",
      "Double-click the installer and approve the Windows User Account Control (UAC) prompt.",
      "Click Install to deploy real-time antivirus, web shield, and ransomware defense.",
      "Launch The Nexbit and activate your 10-day free trial or enter your license key.",
    ],
  },
  trial: {
    title: "10-day free trial & activation",
    description:
      "Every new installation includes 10 days of full Total Security access—real-time antivirus, ransomware folder shield, phishing blocker, and remote-access scam protection.",
    note:
      "No credit card is required to begin your trial. Enter your product key inside the desktop app at any time to upgrade to an annual subscription.",
  },
  troubleshooting: {
    title: "Installation help",
    items: [
      "Uninstall conflicting third-party antivirus software before running setup to avoid driver conflicts.",
      "Verify the SHA-256 checksum above if your organization audits signed executables.",
      "Ensure Windows Update is current so required root certificates and security patches are present.",
    ],
  },
};

function isDesktopRelease(value: unknown): value is DesktopRelease {
  if (!isRecord(value)) return false;

  const stringFields = [
    "version",
    "releaseDate",
    "fileName",
    "fileSize",
    "operatingSystem",
    "downloadUrl",
    "sha256",
  ] as const;

  return (
    stringFields.every((field) => typeof value[field] === "string") &&
    isStringArray(value.minimumRequirements) &&
    typeof value.downloadUrl === "string" &&
    URL.canParse(value.downloadUrl) &&
    new URL(value.downloadUrl).protocol === "https:" &&
    typeof value.sha256 === "string" &&
    /^[a-f\d]{64}$/i.test(value.sha256)
  );
}

function isDownloadContent(value: unknown): value is DownloadContent {
  if (!isRecord(value) || !isRecord(value.hero)) return false;
  if (!isRecord(value.requirements) || !isRecord(value.installation)) {
    return false;
  }
  if (!isRecord(value.trial) || !isRecord(value.troubleshooting)) {
    return false;
  }

  const hasText = (record: Record<string, unknown>, fields: string[]) =>
    fields.every((field) => typeof record[field] === "string");

  return (
    hasText(value.hero, ["eyebrow", "title", "description"]) &&
    (value.release === null || isDesktopRelease(value.release)) &&
    hasText(value.requirements, ["title", "description"]) &&
    isStringArray(value.requirements.items) &&
    hasText(value.installation, ["title", "description"]) &&
    isStringArray(value.installation.steps) &&
    hasText(value.trial, ["title", "description", "note"]) &&
    hasText(value.troubleshooting, ["title"]) &&
    isStringArray(value.troubleshooting.items)
  );
}

export function getDownloadContent(): Promise<DownloadContent> {
  return getContentFromApi(
    "/api/site/download",
    localDownloadContent,
    isDownloadContent,
  );
}
