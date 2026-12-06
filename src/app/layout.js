import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { EnquiryDraftProvider } from "@/providers/EnquiryDraftProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600"],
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
  themeColor: "#172c27",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${playfair.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-ivory text-ink">
        <EnquiryDraftProvider>{children}</EnquiryDraftProvider>
      </body>
    </html>
  );
}