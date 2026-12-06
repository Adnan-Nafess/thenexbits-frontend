type ContentGuard<T> = (value: unknown) => value is T;

export async function getContentFromApi<T>(
  path: string,
  localContent: T,
  isContent: ContentGuard<T>,
): Promise<T> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    return localContent;
  }

  const response = await fetch(
    `${apiBaseUrl.replace(/\/+$/, "")}${path}`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    },
  );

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
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    return localContent;
  }

  const response = await fetch(
    `${apiBaseUrl.replace(/\/+$/, "")}${path}`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    },
  );

  if (response.status === 404) {
    return null;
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
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
