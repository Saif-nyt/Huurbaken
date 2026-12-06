"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

export default function Header({ locale, nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  const links = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/how-it-works`, label: nav.howItWorks },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/faq`, label: nav.faq },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-forest text-ivory transition-shadow duration-300",
        scrolled && "shadow-[0_18px_40px_-28px_rgba(0,0,0,0.65)]",
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link href={`/${locale}`} className="shrink-0" aria-label="Huurbaken">
          <Logo priority />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === `/${locale}`
                ? pathname === link.href
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm transition-colors",
                  active ? "text-ivory" : "text-ivory/70 hover:text-ivory",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px bg-gold transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <LanguageSwitcher
            locale={locale}
            label={nav.languageLabel}
            className="hidden sm:flex"
          />
          <Button
            href={`/${locale}/sell-property`}
            variant="gold"
            size="sm"
            className="hidden sm:inline-flex"
          >
            {nav.cta}
          </Button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.open}
            className="relative z-50 flex h-10 w-10 items-center justify-center text-ivory lg:hidden"
          >
            <span className="sr-only">{open ? nav.close : nav.open}</span>
            <span aria-hidden className="relative block h-3.5 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300",
                  open && "translate-y-[6px] rotate-45",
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
                  "absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300",
                  open && "-translate-y-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 bg-forest px-5 pt-28 transition-opacity duration-300 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-ivory/10 py-5 font-serif text-2xl text-ivory"
            >
              <span className="text-[0.65rem] font-sans font-semibold tracking-[0.2em] text-gold">
                0{index + 1}
              </span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-6">
          <Button
            href={`/${locale}/sell-property`}
            variant="gold"
            size="lg"
            onClick={() => setOpen(false)}
          >
            {nav.cta}
          </Button>
          <LanguageSwitcher locale={locale} label={nav.languageLabel} />
        </div>
      </div>
    </header>
  );
}