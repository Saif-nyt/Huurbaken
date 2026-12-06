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
  "viewing_scheduled",
  "offer_prepared",
  "negotiation",
  "purchased",
  "rejected",
  "archived",
];

// Statuses shown in the dashboard KPI row, in a deliberate order.
export const KPI_STATUSES = [
  "new",
  "under_review",
  "contacted",
  "offer_prepared",
  "purchased",
];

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

