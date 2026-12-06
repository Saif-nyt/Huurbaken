// Single place that knows how to reach the backend API.
// NEXT_PUBLIC_API_URL must point at the Express server origin.
export const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details ?? null;
  }
}

/**
 * Thin fetch wrapper around the backend. Sends cookies so the admin session
 * works, normalises error shapes and always returns parsed JSON or null.
 */
export async function apiFetch(path, { method = "GET", body, headers, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      credentials: "include",
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch {
    // Network-level failure (server down, CORS, offline).
    throw new ApiError("network", 0, null);
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const message =
      data?.error?.message || data?.message || `Request failed (${response.status})`;
    throw new ApiError(message, response.status, data?.error?.details ?? null);
  }

  return data;
}
