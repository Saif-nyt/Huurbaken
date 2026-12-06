import nl from "./dictionaries/nl";
import en from "./dictionaries/en";

export {
  locales,
  defaultLocale,
  hasLocale,
  localeLabels,
  localeNames,
  localeCookieName,
} from "./config";

const dictionaries = { nl, en };

/**
 * Returns the dictionary for a locale, falling back to the default locale.
 * Dictionaries are plain objects so both server and client code can use them.
 */
export function getDictionary(locale) {
  return dictionaries[locale] ?? dictionaries.nl;
}
