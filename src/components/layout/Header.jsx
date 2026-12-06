"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Blueprint from "@/components/ui/Blueprint";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

/**
 * Overlay header.
 *
 * The bar is deliberately transparent at every scroll position and sits above
 * the hero, so the photography begins behind it and the first viewport is not
 * pushed down. Because the page beneath changes from forest to alabaster and
 * back, the wordmark and navigation adapt to the surface at the probe line
 * instead of the bar ever gaining a solid background. A rAF-throttled scroll
 * listener keeps that switch smooth.
 *
 * Sections can declare data-header-tone="light" (for dark surfaces such as the
 * hero and forest bands) or "dark" (for light surfaces); unmarked sections are
 * measured from their painted background colour.
 */
function parseColor(value) {
  const match = value?.match(/^rgba?\(([^)]+)\)$/i);
  if (!match) return null;
  const parts = match[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  return {
    r: parts[0],
    g: parts[1],
    b: parts[2],
    a: parts[3] ?? 1,
  };
}

/**
 * Read the surface directly under the middle of the header. Explicit section
 * annotations win; otherwise walk up from the topmost element to the first
 * painted background and use its luminance. Returns "light" when the header
 * content needs to be light.
 */
function readSurfaceTone(header) {
  if (!header || typeof document === "undefined") return "light";
  const height = header.getBoundingClientRect().height || 64;
  const x = Math.round(window.innerWidth / 2);
  const y = Math.max(1, Math.round(height / 2));
  const stack = document.elementsFromPoint(x, y);

  for (const element of stack) {
    if (header.contains(element)) continue;

    const marked = element.closest("[data-header-tone]");
    if (marked) {
      return marked.getAttribute("data-header-tone") === "light"
        ? "light"
        : "dark";
    }

    let node = element;
    while (node) {
      const color = parseColor(getComputedStyle(node).backgroundColor);
      if (color && color.a >= 0.4) {
        const luminance =
          (0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b) / 255;
        return luminance < 0.46 ? "light" : "dark";
      }
      node = node.parentElement;
    }
    return "light";
  }

  return "light";
}

export default function Header({ locale, nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      setOverDark(readSurfaceTone(headerRef.current) === "light");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // A route change always begins at the top with a transparent header.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setOpen(false);
      setScrolled(window.scrollY > 8);
      setOverDark(readSurfaceTone(headerRef.current) === "light");
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const firstLink = panel?.querySelector('a[href], button:not([disabled])');
    const focusTimer = window.setTimeout(
      () => firstLink?.focus({ preventScroll: true }),
      180,
    );

    const panelFocusables = () =>
      Array.from(
        panel?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);

    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      // The toggle is part of the dialog surface even though it sits in the
      // bar. Keeping it in the cycle gives the panel a real close control
      // without letting focus wander into the covered page behind it.
      const focusables = [toggleRef.current, ...panelFocusables()].filter(
        Boolean,
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (!focusables.includes(active)) {
        event.preventDefault();
        firstLink?.focus({ preventScroll: true });
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Keep the bar transparent while the dark mobile panel is open so the two
  // surfaces read as one uninterrupted field of forest green.
  const onDark = open || overDark;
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
      ref={headerRef}
      data-scrolled={compact ? "true" : "false"}
      data-tone={onDark ? "light" : "dark"}
      className="fixed inset-x-0 top-0 z-50 bg-transparent"
    >
      <div
        aria-hidden
        data-tone={onDark ? "light" : "dark"}
        className="header-glass"
      />
      <a href={`#main-content-${locale}`} className="skip-link">
        {nav.skip}
      </a>

      <div
        className={cn(
          "container-page relative z-50 grid grid-cols-[1fr_auto] items-center gap-4 transition-[height] duration-500 ease-out lg:grid-cols-[auto_1fr_auto] lg:gap-8",
          compact ? "h-16 lg:h-[4.25rem]" : "h-16 lg:h-20",
        )}
      >
        <Link
          href={`/${locale}`}
          className="flex min-h-11 w-fit shrink-0 items-center"
          aria-label="Huurbaken"
        >
          <Logo
            variant={onDark ? "light" : "dark"}
            priority
            className={cn(
              "transition-[height] duration-500 ease-out",
              compact
                ? "h-7 sm:h-8 lg:h-8 xl:h-9"
                : "h-8 sm:h-9 lg:h-9 xl:h-10",
            )}
          />
        </Link>

        <nav
          className="hidden items-center justify-center gap-7 lg:flex xl:gap-9"
          aria-label={nav.primaryLabel}
        >
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative py-2 text-[0.8rem] tracking-[0.01em] transition-colors duration-300",
                  onDark
                    ? active
                      ? "text-ivory"
                      : "text-ivory/75 hover:text-ivory"
                    : active
                      ? "text-forest"
                      : "text-forest/70 hover:text-forest",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-px origin-left bg-terracotta transition-transform duration-300 ease-out",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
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
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={`mobile-menu-${locale}`}
            aria-label={open ? nav.close : nav.open}
            className={cn(
              "relative z-50 -mr-1 flex h-11 w-11 items-center justify-center transition-colors duration-300 lg:hidden",
              onDark ? "text-ivory" : "text-forest",
            )}
          >
            <span className="sr-only">{open ? nav.close : nav.open}</span>
            <span aria-hidden className="relative block h-3.5 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ease-out",
                  open && "translate-y-[6.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-px w-6 -translate-y-1/2 bg-current transition-opacity duration-200",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300 ease-out",
                  open && "-translate-y-[6.5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        ref={panelRef}
        id={`mobile-menu-${locale}`}
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-hidden={!open}
        aria-label={nav.mobileLabel}
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest-deep px-6 pb-10 pt-[calc(var(--header-h)+1.25rem)] text-ivory transition-[opacity,visibility] duration-500 ease-out lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div
          aria-hidden
          className="grid-lines pointer-events-none absolute inset-0 opacity-25"
        />
        <Blueprint
          variant="elevation"
          strokeWidth={0.8}
          className="pointer-events-none absolute -right-16 bottom-24 w-72 text-ivory/10"
        />

        <div className="relative flex items-center justify-between border-t border-ivory/15 pt-3">
          <span className="spec text-ivory/40">Menu</span>
          <span className="spec text-ivory/40">
            {String(links.length).padStart(2, "0")} sections
          </span>
        </div>

        <nav className="relative mt-3 flex flex-col" aria-label={nav.mobileLabel}>
          {links.map((link, index) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${80 + index * 40}ms` : "0ms" }}
                className={cn(
                  "flex items-baseline gap-5 border-b border-ivory/12 py-5 font-serif text-[1.85rem] leading-tight transition-all duration-500 ease-out",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0",
                )}
              >
                <span
                  className={cn(
                    "font-sans text-[0.6rem] font-semibold tracking-[0.24em]",
                    active ? "text-terracotta-light" : "text-ivory/55",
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
          style={{ transitionDelay: open ? "320ms" : "0ms" }}
          className={cn(
            "relative mt-auto flex flex-col gap-6 pt-9 transition-all duration-500 ease-out",
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
        >
          <Button
            href={`/${locale}/sell-property`}
            variant="accent"
            size="lg"
            onClick={() => setOpen(false)}
          >
            {nav.cta}
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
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
