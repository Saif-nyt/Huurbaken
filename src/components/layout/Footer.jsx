import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer({ locale, footer, nav }) {
  const year = await getCopyrightYear();
  const navLinks = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/how-it-works`, label: nav.howItWorks },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/faq`, label: nav.faq },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  const legalLinks = [
    { href: `/${locale}/privacy`, label: footer.privacy },
    { href: `/${locale}/imprint`, label: footer.imprint },
  ];

  return (
    <footer data-header-tone="light" className="mt-auto bg-forest text-ivory">
      <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-5">
          <Logo className="h-9 sm:h-10" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
            {footer.description}
          </p>
          <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-terracotta-light">
            {footer.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`/${locale}/sell-property`} variant="accent" size="sm">
              {nav.cta}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
            <Link
              href={`/${locale}/contact`}
              className="link-underline inline-flex h-[2.65rem] items-center text-sm text-ivory/75 hover:text-ivory"
            >
              {nav.contact}
            </Link>
          </div>
        </div>

        <nav className="lg:col-span-2" aria-label={footer.navHeading}>
          <h2 className="label text-ivory/60">{footer.navHeading}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ivory/70 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="label text-ivory/60">{footer.legalHeading}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ivory/70 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="label text-ivory/60">{footer.contactHeading}</h2>
          <p className="mt-5 text-sm leading-relaxed text-ivory/60">
            {footer.contactPlaceholder}
          </p>
          <Link
            href={`/${locale}/contact`}
            className="link-underline mt-5 inline-block text-sm text-ivory"
          >
            {nav.contact} →
          </Link>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-4 py-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Huurbaken. {footer.rights}
          </p>
          <LanguageSwitcher
            locale={locale}
            label={nav.languageLabel}
            tone="light"
          />
        </Container>
      </div>
    </footer>
  );
}
