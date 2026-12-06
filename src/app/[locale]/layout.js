import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HtmlLang from "@/components/layout/HtmlLang";
import { getDictionary, hasLocale, locales } from "@/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <>
      <HtmlLang locale={locale} />
      <Header locale={locale} nav={dict.nav} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} footer={dict.footer} nav={dict.nav} />
    </>
  );
}