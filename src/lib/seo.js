import { getDictionary } from "@/i18n";
import { locales } from "@/i18n/config";

/**
 * Builds consistent, locale-aware metadata. Path must start with a slash
 * and exclude the locale prefix (e.g. "/how-it-works").
 */
export function buildMetadata({ locale, page, path = "", image }) {
  const dict = getDictionary(locale);
  const meta = dict.meta[page];
  const canonical = `/${locale}${path}`;
  const ogImage = image || "/images/hero.jpg";

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: Object.fromEntries(
        locales.map((code) => [code, `/${code}${path}`]),
      ),
    },
    openGraph: {
      type: "website",
      siteName: "Huurbaken",
      title: meta.title,
      description: meta.description,
      url: canonical,
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      images: [{ url: ogImage, width: 2400, height: 1500, alt: meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
  };
}