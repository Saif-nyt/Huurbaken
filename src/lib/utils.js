/** Joins truthy class names. A tiny helper instead of a dependency. */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

// Permissive international phone check: digits with optional +, spaces,
// slashes, dots and hyphens, at least 6 digits.
export function isValidPhone(value) {
  const trimmed = String(value).trim();
  if (!/^[+()\d\s./-]+$/.test(trimmed)) return false;
  return (trimmed.match(/\d/g) || []).length >= 6;
}

export function isValidPostalCode(value) {
  return /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(String(value).trim());
}

export function isPositiveNumber(value) {
  if (value === "" || value === null || value === undefined) return false;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0;
}

const dateLocales = { nl: "nl-NL", en: "en-GB" };

export function formatDate(value, locale = "nl") {
  if (!value) return "—";
  return new Intl.DateTimeFormat(dateLocales[locale] ?? "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatDateTime(value, locale = "nl") {
  if (!value) return "—";
  return new Intl.DateTimeFormat(dateLocales[locale] ?? "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatCurrency(value, locale = "nl") {
  if (value === "" || value === null || value === undefined) return "—";
  return new Intl.NumberFormat(dateLocales[locale] ?? "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Number(value));
}
