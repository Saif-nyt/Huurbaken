// Enum values shared by the enquiry form, the API and the admin UI.
// Keep these in sync with the backend validators.

export const PROPERTY_TYPES = [
  "apartment",
  "single_family",
  "multi_family",
  "residential_building",
  "mixed_use",
  "commercial",
  "portfolio",
  "other",
];

export const OCCUPANCIES = [
  "rented",
  "partially_rented",
  "vacant",
  "owner_occupied",
  "other",
];

export const CONDITIONS = [
  "as_new",
  "good",
  "needs_renovation",
  "needs_major_renovation",
  "unknown",
];

export const TIMEFRAMES = [
  "asap",
  "within_3_months",
  "within_6_months",
  "within_12_months",
  "flexible",
  "unsure",
];

export const CONTACT_METHODS = ["email", "phone", "both"];

export const STATUSES = [
  "new",
  "under_review",
  "contacted",
  "offer_prepared",
  "negotiation",
  "purchased",
  "rejected",
  "on_hold",
];

// The single user-facing vocabulary for statuses. The dashboard, the list
// filters, the inline controls and the detail page all read from here so the
// eight states are never spelled differently in two places.
export const STATUS_LABELS = {
  new: "New",
  under_review: "Under Review",
  contacted: "Contacted",
  offer_prepared: "Offer Prepared",
  negotiation: "Negotiation",
  purchased: "Purchased",
  rejected: "Rejected",
  on_hold: "On Hold",
};

export function statusLabel(value) {
  return STATUS_LABELS[value] ?? value ?? "";
}

// Statuses shown in the dashboard KPI row. Literally the same list so the KPI
// row and the API contract cannot drift apart.
export const KPI_STATUSES = STATUSES;

// Date filters offered by the admin enquiry list.
export const SUBMISSION_RANGES = [
  { value: "last_7_days", label: "Last 7 days" },
  { value: "last_30_days", label: "Last 30 days" },
  { value: "last_90_days", label: "Last 90 days" },
  { value: "this_year", label: "This year" },
];

const SUBMISSION_RANGE_DAYS = {
  last_7_days: 7,
  last_30_days: 30,
  last_90_days: 90,
};

/** Resolve a preset submission range to an ISO `from` bound (inclusive). */
export function submissionRangeFrom(value, now = new Date()) {
  if (!value) return undefined;
  if (value === "this_year") {
    return new Date(now.getFullYear(), 0, 1).toISOString().slice(0, 10);
  }
  const days = SUBMISSION_RANGE_DAYS[value];
  if (!days) return undefined;
  const from = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  return from.toISOString().slice(0, 10);
}

// Default country shown in the enquiry form, per locale.
export const DEFAULT_COUNTRY_BY_LOCALE = {
  de: "Deutschland",
  en: "Germany",
};

// German federal states, used by the dossier identity step.
export const FEDERAL_STATES = [
  "Baden-Württemberg",
  "Bayern",
  "Berlin",
  "Brandenburg",
  "Bremen",
  "Hamburg",
  "Hessen",
  "Mecklenburg-Vorpommern",
  "Niedersachsen",
  "Nordrhein-Westfalen",
  "Rheinland-Pfalz",
  "Saarland",
  "Sachsen",
  "Sachsen-Anhalt",
  "Schleswig-Holstein",
  "Thüringen",
];

// The four primary dossier property categories, each mapped to the schema enum
// plus secondary types so nothing from the existing API is lost.
export const DOSSIER_PROPERTY_CARDS = [
  { value: "apartment", aliases: [] },
  { value: "single_family", aliases: [] },
  { value: "multi_family", aliases: [] },
  { value: "mixed_use", aliases: [] },
];

// Public URL vocabulary for the homepage entry point. The API keeps its
// established enum values; these are the readable slugs used in ?type=.
export const DOSSIER_TYPE_SLUGS = {
  apartment: "apartment",
  single_family: "house",
  multi_family: "multi-family",
  mixed_use: "mixed-use",
};

const DOSSIER_TYPE_PARAM_MAP = {
  apartment: "apartment",
  house: "single_family",
  "single-family": "single_family",
  single_family: "single_family",
  "multi-family": "multi_family",
  multi_family: "multi_family",
  "mixed-use": "mixed_use",
  mixed_use: "mixed_use",
};

/** Resolve a public or legacy URL value to the dossier/API enum. */
export function resolveDossierPropertyType(value) {
  if (typeof value !== "string") return "";
  return DOSSIER_TYPE_PARAM_MAP[value.trim().toLowerCase()] ?? "";
}

/** The readable URL slug for a dossier enum; empty for secondary types. */
export function dossierTypeSlug(value) {
  return DOSSIER_TYPE_SLUGS[value] ?? "";
}

