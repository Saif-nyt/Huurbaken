"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * Swaps the first path segment while keeping the rest of the route intact.
 * This is a client-side transition: the draft provider sits above the locale
 * segment, so typed values and selected photographs survive the switch without
 * a document reload. The server-rendered shell is replaced cleanly by the
 * App Router, leaving no duplicate landmarks or IDs behind.
 */
export default function LanguageSwitcher({
  locale,
  label,
  tone = "light",
  className,
  onNavigate,
}) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.split("/").slice(2).join("/");

  // The proxy stores the chosen locale whenever a prefixed route is visited.
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex items-center text-[0.7rem] font-semibold tracking-[0.22em]",
        className,
      )}
    >
      {locales.map((code, index) => {
        const active = code === locale;
        return (
          <span key={code} className="flex items-center">
            {index > 0 && (
              <span
                aria-hidden
                className={cn(
                  "mx-1.5",
                  tone === "light" ? "text-ivory/25" : "text-forest/25",
                )}
              >
                /
              </span>
            )}
            <Link
              href={`/${code}${rest ? `/${rest}` : ""}`}
              hrefLang={code}
              aria-current={active ? "true" : undefined}
              onClick={onNavigate}
              className={cn(
                "inline-flex h-11 min-w-6 items-center justify-center transition-colors",
                tone === "light"
                  ? active
                    ? "text-ivory"
                    : "text-ivory/55 hover:text-ivory"
                  : active
                    ? "text-forest"
                    : "text-forest/50 hover:text-forest",
              )}
            >
              {localeLabels[code]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}