import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { EnquiryDraftProvider } from "@/providers/EnquiryDraftProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Editorial display face. Instrument Serif is a high-contrast, slightly
// condensed serif — closer to an architectural journal than a luxury template.
// It ships a single 400 weight plus italic, so the type scale is built around
// optical size, line breaks and tracking rather than weight.
const display = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
  adjustFontFallback: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const defaultTitle = "Huurbaken — Immobilien direkt ankaufen";
const defaultDescription =
  "Huurbaken kauft Wohnimmobilien und Gebäude direkt von Eigentümern. Übermitteln Sie Ihre Objektdaten vertraulich und unverbindlich zur ersten Einschätzung.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  applicationName: "Huurbaken",
  openGraph: {
    type: "website",
    siteName: "Huurbaken",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/hero.jpg",
        width: 2400,
        height: 1500,
        alt: "Modernes Wohngebäude",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/hero.jpg"],
  },
};

export const viewport = {
  themeColor: "#16302b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${display.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-ivory text-ink">
        <noscript>
          <style>{`.rise{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <EnquiryDraftProvider>{children}</EnquiryDraftProvider>
      </body>
    </html>
  );
}