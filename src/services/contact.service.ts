export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

export type ContactResponse = {
  success: boolean;
  message: string;
};

// Future API endpoint:
// POST {NEXT_PUBLIC_API_BASE_URL}/api/contact

export async function submitContactMessage(
  payload: ContactMessage,
): Promise<ContactResponse> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error(
      "Contact form submission is not configured yet. Please try again later.",
    );
  }

  const response = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to send your message. Please try again.",
    );
  }

  return {
    success: true,
    message: data?.message || "Your message has been submitted successfully.",
  };
}
