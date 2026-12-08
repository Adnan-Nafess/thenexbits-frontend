import { postBackendPublic } from "./contentApi";

export type InquiryType = "GENERAL" | "PRICING" | "SUPPORT" | "PARTNERSHIP";

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  inquiryType?: InquiryType;
  subject: string;
  message: string;
};

export type ContactResponse = {
  success: boolean;
  message: string;
};

export type BusinessQuotePayload = {
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  deviceCount: number;
  message?: string;
};

export type TrialRequestPayload = {
  fullName: string;
  email: string;
  phone?: string;
  osPlatform: "WINDOWS" | "MACOS" | "LINUX";
  planSlug?: string;
};

export type TrialRequestResult = {
  request: {
    id: string;
    fullName: string;
    email: string;
    osPlatform: string;
    planSlug: string | null;
    status: string;
    createdAt: string;
  };
  latestRelease: {
    id: string;
    version: string;
    platform: string;
    downloadUrl: string;
    fileSizeLabel: string | null;
    sha256Checksum: string | null;
  } | null;
};

function resolveInquiryType(subject: string, explicit?: InquiryType): InquiryType {
  if (explicit) return explicit;
  const normalized = subject.toLowerCase();
  if (normalized.includes("pricing") || normalized.includes("plan")) {
    return "PRICING";
  }
  if (normalized.includes("download") || normalized.includes("install") || normalized.includes("support")) {
    return "SUPPORT";
  }
  if (normalized.includes("partner")) {
    return "PARTNERSHIP";
  }
  return "GENERAL";
}

export async function submitContactMessage(
  payload: ContactMessage,
): Promise<ContactResponse> {
  const result = await postBackendPublic("/inquiries", {
    name: payload.name,
    email: payload.email,
    phone: payload.phone ?? "",
    inquiryType: resolveInquiryType(payload.subject, payload.inquiryType),
    subject: payload.subject,
    message: payload.message,
  });

  return {
    success: true,
    message: result.message || "Your inquiry has been submitted successfully.",
  };
}

export async function submitBusinessQuote(
  payload: BusinessQuotePayload,
): Promise<ContactResponse> {
  const result = await postBackendPublic("/quotes", {
    companyName: payload.companyName,
    contactName: payload.contactName,
    email: payload.email,
    phone: payload.phone ?? "",
    deviceCount: payload.deviceCount,
    message: payload.message ?? "",
  });

  return {
    success: true,
    message: result.message || "Business quote request submitted successfully.",
  };
}

export async function submitTrialRequest(
  payload: TrialRequestPayload,
): Promise<{ success: boolean; message: string; data: TrialRequestResult }> {
  const result = await postBackendPublic<TrialRequestResult>("/trials", {
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone ?? "",
    osPlatform: payload.osPlatform,
    planSlug: payload.planSlug || undefined,
  });

  return {
    success: true,
    message: result.message || "Free trial request submitted successfully.",
    data: result.data,
  };
}
