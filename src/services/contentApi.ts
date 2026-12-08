type ContentGuard<T> = (value: unknown) => value is T;

export type BackendApiEnvelope<T> = {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
};

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_BASE_URL ?? "")
    .trim()
    .replace(/\/+$/, "");
}

function formatBackendErrorMessage(payload: unknown, fallback: string): string {
  if (!isRecord(payload)) {
    return fallback;
  }

  const baseMessage =
    typeof payload.message === "string" && payload.message.trim()
      ? payload.message.trim()
      : fallback;

  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const details = payload.errors
      .map((item) =>
        isRecord(item) && typeof item.message === "string"
          ? item.message
          : null,
      )
      .filter((msg): msg is string => Boolean(msg));

    if (details.length > 0) {
      return details.join(" ");
    }
  }

  return baseMessage;
}

export async function fetchBackendPublic<T>(
  path: string,
  options: { allow404?: boolean } = {},
): Promise<T | null> {
  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) {
    return null;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${apiBaseUrl}/api/v1/public${normalizedPath}`, {
    headers: { Accept: "application/json" },
  });

  if (options.allow404 && response.status === 404) {
    return null;
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      formatBackendErrorMessage(
        payload,
        `Unable to load website content from /api/v1/public${normalizedPath} (HTTP ${response.status}).`,
      ),
    );
  }

  if (isRecord(payload) && "data" in payload && payload.success === true) {
    return payload.data as T;
  }

  return payload as T;
}

export async function postBackendPublic<T>(
  path: string,
  body: unknown,
): Promise<{ data: T; message: string }> {
  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) {
    throw new Error(
      "Backend API is not configured yet. Set NEXT_PUBLIC_API_BASE_URL to enable submissions.",
    );
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${apiBaseUrl}/api/v1/public${normalizedPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      formatBackendErrorMessage(
        payload,
        `Request failed with status ${response.status}. Please try again.`,
      ),
    );
  }

  if (isRecord(payload) && "data" in payload) {
    return {
      data: payload.data as T,
      message:
        typeof payload.message === "string"
          ? payload.message
          : "Request completed successfully.",
    };
  }

  return {
    data: payload as T,
    message: "Request completed successfully.",
  };
}

export async function getContentFromApi<T>(
  path: string,
  localContent: T,
  isContent: ContentGuard<T>,
): Promise<T> {
  const apiBaseUrl = getApiBaseUrl();

  if (!apiBaseUrl) {
    return localContent;
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { Accept: "application/json" },
  });

  // Static pages without dedicated backend endpoints yet fall back cleanly to local content.
  if (response.status === 404) {
    return localContent;
  }

  if (!response.ok) {
    throw new Error(
      `Unable to load website content from ${path} (HTTP ${response.status}).`,
    );
  }

  const content: unknown = await response.json();

  if (!isContent(content)) {
    throw new Error(`The website content response from ${path} is invalid.`);
  }

  return content;
}

export async function getOptionalContentFromApi<T>(
  path: string,
  localContent: T | null,
  isContent: ContentGuard<T>,
): Promise<T | null> {
  const apiBaseUrl = getApiBaseUrl();

  if (!apiBaseUrl) {
    return localContent;
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (response.status === 404) {
    return localContent;
  }

  if (!response.ok) {
    throw new Error(
      `Unable to load website content from ${path} (HTTP ${response.status}).`,
    );
  }

  const content: unknown = await response.json();

  if (!isContent(content)) {
    throw new Error(`The website content response from ${path} is invalid.`);
  }

  return content;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}
