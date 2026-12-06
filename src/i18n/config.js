// German is the default visitor experience; English is the secondary locale.
export const locales = ["de", "en"];
export const defaultLocale = "de";
export const localeCookieName = "huurbaken_locale";

/** Label shown in the language switcher for each locale. */
export const localeLabels = {
  de: "DE",
  en: "EN",
};

/** Human readable names, used for the <html lang> and metadata. */
export const localeNames = {
  de: "Deutsch",
  en: "English",
};

export function hasLocale(value) {
  return typeof value === "string" && locales.includes(value);
}
