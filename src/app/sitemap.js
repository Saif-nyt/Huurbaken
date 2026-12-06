import { locales } from "@/i18n/config";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const paths = [
  "",
  "/how-it-works",
  "/about",
  "/faq",
  "/contact",
  "/sell-property",
  "/privacy",
  "/imprint",
];

export default function sitemap() {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((code) => [code, `${siteUrl}/${code}${path}`]),
        ),
      },
    })),
  );
}