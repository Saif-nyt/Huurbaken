"use client";

import Link from "next/link";
import EnquiryForm from "@/components/form/EnquiryForm";
import PageHero from "@/components/layout/PageHero";
import { useEnquiryDraft } from "@/providers/EnquiryDraftProvider";
import { cn } from "@/lib/utils";

/**
 * The sell page keeps the form mounted through submission. When the dossier is
 * received, the marketing hero retracts and the confirmation takes the full
 * width of the page; resetting restores the introduction without losing the
 * component instance or the submission state.
 */
export default function SellExperience({ locale, dict, initialPropertyType }) {
  const t = dict.sell;
  const { submission } = useEnquiryDraft();
  const received = Boolean(submission);

  return (
    <>
      {!received && (
        <PageHero
          eyebrow={t.hero.eyebrow}
          title={t.hero.title}
          text={t.hero.text}
        />
      )}

      <section className={cn("bg-alabaster", received && "pt-6")}>
        <div
          className={cn(
            !received && "container-page py-14 lg:py-20",
          )}
        >
          {!received && (
            <div className="mb-10 grid gap-6 border-b border-forest/15 pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="spec text-terracotta-deep">{t.panel.kicker}</p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  {t.introText}
                </p>
              </div>

              <div className="lg:col-span-5 lg:pl-10">
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {dict.hero.trust.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-terracotta"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {t.asidePrivacy}{" "}
                  <Link
                    href={`/${locale}/privacy`}
                    className="text-forest underline underline-offset-2 hover:text-terracotta-deep"
                  >
                    {t.privacyLink}
                  </Link>
                </p>
              </div>
            </div>
          )}

          <EnquiryForm
            locale={locale}
            dict={dict}
            initialPropertyType={initialPropertyType}
          />
        </div>
      </section>
    </>
  );
}
