// Single place that knows how to reach the backend API.
// NEXT_PUBLIC_API_URL must point at the Express server origin.
const configuredApiBase = process.env.NEXT_PUBLIC_API_URL?.trim();

if (process.env.NODE_ENV === "production" && !configuredApiBase) {
  throw new Error("NEXT_PUBLIC_API_URL must be set for production builds.");
}

export const API_BASE = (configuredApiBase || "http://localhost:4000").replace(
  /\/$/,
  "",
);

export class ApiError extends Error {
  constructor(message, status, details, code = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details ?? null;
    this.code = code;
  }
}

export function apiUrl(path) {
  return `${API_BASE}${path}`;
}

function parseBody(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function errorFrom(response, data) {
  const message =
    data?.error?.message ||
    data?.message ||
    `Request failed (${response.status})`;
  return new ApiError(
    message,
    response.status,
    data?.error?.details ?? null,
    data?.error?.code ?? null,
  );
}

/**
 * Fetch wrappers normalise API errors and send cookies. Admin APIs are called
 * directly; public enquiry requests use a same-origin frontend route handler.
 */
async function fetchApi(url, { method = "GET", body, headers, signal } = {}) {
  let response;
  try {
    response = await fetch(url, {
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

  const data = parseBody(await response.text());
  if (!response.ok) throw errorFrom(response, data);
  return data;
}

export function apiFetch(path, options) {
  return fetchApi(apiUrl(path), options);
}

export function appApiFetch(path, options) {
  return fetchApi(path, options);
}
