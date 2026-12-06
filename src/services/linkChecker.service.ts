import { isRecord } from "./contentApi";

export type LinkCheckResult = {
  status: "safe" | "suspicious" | "info";
  message: string;
};

// Future API endpoint:
// POST {NEXT_PUBLIC_API_BASE_URL}/api/site/check-link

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

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (apiBaseUrl) {
    const response = await fetch(
      `${apiBaseUrl.replace(/\/+$/, "")}/api/site/check-link`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ url: parsed.toString() }),
      },
    );

    const payload: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage =
        isRecord(payload) && typeof payload.message === "string"
          ? payload.message
          : "Unable to complete the security lookup right now. Please try again.";
      throw new Error(errorMessage);
    }

    if (
      isRecord(payload) &&
      (payload.status === "safe" ||
        payload.status === "suspicious" ||
        payload.status === "info") &&
      typeof payload.message === "string"
    ) {
      return {
        status: payload.status,
        message: payload.message,
      };
    }

    throw new Error("Received an unexpected response from the link scanner.");
  }

  // Local syntax & heuristic pre-check when the live threat API is not yet wired.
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
