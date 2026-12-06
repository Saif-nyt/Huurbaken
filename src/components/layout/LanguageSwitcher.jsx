"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * Swaps the first path segment while keeping the rest of the route intact.
 * Also stores the choice so a later visit to "/" lands in the same language.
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
              aria-current={active ? "true" : undefined}
              onClick={onNavigate}
              className={cn(
                "transition-colors",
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