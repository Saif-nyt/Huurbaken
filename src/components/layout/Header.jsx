"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

/**
 * Overlay header: it sits transparently on top of the dark hero (and the dark
 * page heroes) and settles into a warm alabaster surface once the visitor
 * scrolls. Every route begins on a forest surface, so the light wordmark and
 * ivory navigation are always readable in the resting state.
 */
export default function Header({ locale, nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // While the mobile panel is open the bar must stay transparent so the dark
  // panel reads as one surface.
  const solid = scrolled && !open;
  const onDark = !solid;
  const compact = scrolled;

  const links = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/how-it-works`, label: nav.howItWorks },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/faq`, label: nav.faq },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  const isActive = (href) =>
    href === `/${locale}` ? pathname === href : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out",
        solid
          ? "border-forest/10 bg-alabaster shadow-header"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "container-page relative z-50 grid grid-cols-[1fr_auto] items-center gap-4 transition-[height] duration-500 ease-out lg:grid-cols-[auto_1fr_auto] lg:gap-8",
          compact ? "h-16 lg:h-[4.5rem]" : "h-[4.75rem] lg:h-[5.75rem]",
        )}
      >
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center"
          aria-label="Huurbaken"
        >
          <Logo
            variant={onDark ? "light" : "dark"}
            priority
            className={cn(
              "transition-[width] duration-500 ease-out",
              compact
                ? "w-[142px] sm:w-[162px]"
                : "w-[162px] sm:w-[186px] lg:w-[214px]",
            )}
          />
        </Link>

        <nav
          className="hidden items-center justify-center gap-9 lg:flex"
          aria-label="Primary"
        >
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[0.82rem] tracking-[0.02em] transition-colors duration-300",
                  onDark
                    ? active
                      ? "text-ivory"
                      : "text-ivory/65 hover:text-ivory"
                    : active
                      ? "text-forest"
                      : "text-forest/60 hover:text-forest",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-px origin-left bg-terracotta transition-transform duration-300 ease-out",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-4 sm:gap-5">
          <div className="hidden sm:flex">
            <LanguageSwitcher
              locale={locale}
              label={nav.languageLabel}
              tone={onDark ? "light" : "dark"}
            />
          </div>
          <div className="hidden sm:block">
            <Button
              href={`/${locale}/sell-property`}
              variant="accent"
              size="sm"
            >
              {nav.cta}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.open}
            className={cn(
              "relative z-50 flex h-11 w-11 items-center justify-center transition-colors duration-300 lg:hidden",
              onDark ? "text-ivory" : "text-forest",
            )}
          >
            <span className="sr-only">{open ? nav.close : nav.open}</span>
            <span aria-hidden className="relative block h-3.5 w-7">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-7 bg-current transition-transform duration-300 ease-out",
                  open && "translate-y-[6.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-px w-7 -translate-y-1/2 bg-current transition-opacity duration-200",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-7 bg-current transition-transform duration-300 ease-out",
                  open && "-translate-y-[6.5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-forest px-6 pb-12 pt-24 text-ivory transition-[opacity,visibility] duration-500 ease-out lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div
          aria-hidden
          className="grid-lines pointer-events-none absolute inset-0 opacity-30"
        />

        <nav className="relative flex flex-col" aria-label="Mobile">
          {links.map((link, index) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${90 + index * 45}ms` : "0ms" }}
                className={cn(
                  "flex items-baseline gap-5 border-b border-ivory/10 py-5 font-serif text-[1.75rem] transition-all duration-500 ease-out",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0",
                )}
              >
                <span
                  className={cn(
                    "font-sans text-[0.6rem] font-semibold tracking-[0.24em]",
                    active ? "text-terracotta" : "text-ivory/35",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={active ? "text-ivory" : "text-ivory/85"}>
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div
          style={{ transitionDelay: open ? "340ms" : "0ms" }}
          className={cn(
            "relative mt-auto flex flex-col gap-7 pt-10 transition-all duration-500 ease-out",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <Button
            href={`/${locale}/sell-property`}
            variant="accent"
            size="lg"
            onClick={() => setOpen(false)}
          >
            {nav.cta}
          </Button>
          <LanguageSwitcher
            locale={locale}
            label={nav.languageLabel}
            onNavigate={() => setOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}
