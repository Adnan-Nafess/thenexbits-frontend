import { getApiBaseUrl, isRecord, postBackendPublic } from "./contentApi";

export type LinkCheckResult = {
  status: "safe" | "suspicious" | "info";
  message: string;
};

export async function checkUrlSafety(rawUrl: string): Promise<LinkCheckResult> {
  const normalized = rawUrl.trim();

  if (!normalized) {
    return {
      status: "info",
      message: "Please enter a website URL to inspect.",
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(
      /^https?:\/\//i.test(normalized) ? normalized : `https://${normalized}`,
    );
  } catch {
    return {
      status: "suspicious",
      message:
        "That doesn't look like a valid URL. Double-check the address format before visiting.",
    };
  }

  if (getApiBaseUrl()) {
    const { data } = await postBackendPublic<unknown>("/check-link", {
      url: parsed.toString(),
    });

    if (
      isRecord(data) &&
      (data.status === "safe" ||
        data.status === "suspicious" ||
        data.status === "info") &&
      typeof data.message === "string"
    ) {
      return {
        status: data.status,
        message: data.message,
      };
    }

    throw new Error("Received an unexpected response from the link scanner.");
  }

  // Local syntax & heuristic pre-check when the live threat API is not configured.
  if (parsed.protocol === "http:") {
    return {
      status: "suspicious",
      message: `Warning: ${parsed.hostname} uses unencrypted HTTP. Avoid entering passwords or payment details unless verified.`,
    };
  }

  if (parsed.hostname.includes("xn--") || parsed.username || parsed.password) {
    return {
      status: "suspicious",
      message: `Caution: ${parsed.hostname} contains obfuscated domain characters or embedded credentials commonly seen in phishing links.`,
    };
  }

  return {
    status: "safe",
    message: `No obvious URL structure flags detected for ${parsed.hostname}. For full real-time threat reputation scanning, enable The Nexbit Web Shield on your PC.`,
  };
}
