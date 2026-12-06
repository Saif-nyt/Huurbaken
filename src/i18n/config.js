// Dutch is the default visitor experience; English is the secondary locale.
export const locales = ["nl", "en"];
export const defaultLocale = "nl";
export const localeCookieName = "huurbaken_locale";

/** Label shown in the language switcher for each locale. */
export const localeLabels = {
  nl: "NL",
  en: "EN",
};

/** Human readable names, used for the <html lang> and metadata. */
export const localeNames = {
  nl: "Nederlands",
  en: "English",
};

export function hasLocale(value) {
  return typeof value === "string" && locales.includes(value);
}
