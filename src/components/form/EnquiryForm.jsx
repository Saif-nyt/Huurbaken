"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { ApiError } from "@/lib/api";
import {
  ENQUIRY_STEP_COUNT,
  firstInvalidStep,
  getInitialValues,
  toPayload,
  validateAll,
  validateStep,
} from "@/lib/enquiry";
import { inquiries } from "@/lib/services";
import { cn } from "@/lib/utils";
import { useEnquiryDraft } from "@/providers/EnquiryDraftProvider";
import EnquiryStepFields from "./EnquiryStepFields";

export default function EnquiryForm({ locale, dict }) {
  const t = dict.sell;
  const { draft, setDraft } = useEnquiryDraft();

  const [values, setValues] = useState(
    () => draft?.values ?? getInitialValues(locale),
  );
  const [step, setStep] = useState(() => draft?.step ?? 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  const submittingRef = useRef(false);
  const topRef = useRef(null);

  // Persist the draft above the locale routes so switching language keeps it.
  useEffect(() => {
    setDraft({ values, step });
  }, [values, step, setDraft]);

  function scrollToTop() {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    topRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }

  function handleChange(key, value) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
    if (serverError) setServerError("");
  }

  function goNext() {
    const stepErrors = validateStep(step, values, t.validation);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setServerError(t.validation.summary);
      return;
    }
    setErrors({});
    setServerError("");
    setStep((current) => Math.min(current + 1, ENQUIRY_STEP_COUNT - 1));
    scrollToTop();
  }

  function goBack() {
    setErrors({});
    setServerError("");
    setStep((current) => Math.max(current - 1, 0));
    scrollToTop();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    const allErrors = validateAll(values, t.validation);
    if (Object.keys(allErrors).length > 0) {
      const invalidStep = firstInvalidStep(values, t.validation);
      setErrors(allErrors);
      if (invalidStep !== null) setStep(invalidStep);
      setServerError(t.validation.summary);
      scrollToTop();
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setServerError("");

    try {
      const response = await inquiries.create(toPayload(values, locale));
      setReference(response?.data?.reference ?? "");
      setStatus("success");
      setDraft(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setStatus("idle");
      if (error instanceof ApiError && error.status === 0) {
        setServerError(t.errors.network);
      } else if (error instanceof ApiError && error.status === 429) {
        setServerError(t.errors.rate);
      } else {
        setServerError(t.errors.server);
      }
      scrollToTop();
    } finally {
      submittingRef.current = false;
    }
  }

  function resetForm() {
    setValues(getInitialValues(locale));
    setStep(0);
    setErrors({});
    setServerError("");
    setReference("");
    setStatus("idle");
    setDraft(null);
    scrollToTop();
  }

  if (status === "success") {
    return (
      <div
        ref={topRef}
        className="scroll-mt-28 border border-forest/15 bg-white p-7 sm:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6"
          >
            <path
              d="m5 12 4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <h2 className="mt-6 text-3xl text-forest">{t.success.title}</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          {t.success.text}
        </p>

        {reference && (
          <div className="mt-8 border border-forest/15 bg-ivory p-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
              {t.success.referenceLabel}
            </p>
            <p className="mt-2 font-mono text-lg tracking-wide text-forest">
              {reference}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {t.success.referenceNote}
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={resetForm} variant="primary">
            {t.success.newRequest}
          </Button>
          <Button href={`/${locale}`} variant="outline">
            {t.success.toHome}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      <div className="border border-forest/15 bg-white">
        <div className="border-b border-forest/15 px-6 py-6 sm:px-8">
          <ol className="flex gap-3">
            {t.steps.map((entry, index) => (
              <li key={entry.n} className="flex-1">
                <div
                  className={cn(
                    "h-1 w-full transition-colors duration-300",
                    index <= step ? "bg-gold" : "bg-forest/15",
                  )}
                />
                <div className="mt-3 flex items-baseline gap-2">
                  <span
                    className={cn(
                      "font-serif text-sm",
                      index === step ? "text-gold-deep" : "text-muted/60",
                    )}
                  >
                    {entry.n}
                  </span>
                  <span
                    className={cn(
                      "text-[0.62rem] font-semibold uppercase tracking-[0.14em]",
                      index === step ? "text-forest" : "text-muted/60",
                    )}
                  >
                    {entry.short}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-7 sm:px-8 sm:py-8">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
              {dict.common.step} {step + 1} {dict.common.of}{" "}
              {ENQUIRY_STEP_COUNT}
            </p>
            <h2 className="mt-3 text-2xl text-forest">{t.steps[step].title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.steps[step].text}
            </p>

            <div className="mt-7">
              <EnquiryStepFields
                step={step}
                values={values}
                errors={errors}
                onChange={handleChange}
                dict={dict}
                locale={locale}
              />
            </div>

            {serverError && (
              <p
                role="alert"
                className="mt-6 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800"
              >
                {serverError}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-forest/15 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              {step > 0 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="text-sm font-medium text-forest transition-colors hover:text-gold-deep"
                >
                  ← {dict.common.previous}
                </button>
              ) : (
                <span className="text-xs text-muted">{t.introText}</span>
              )}
            </div>

            {step < ENQUIRY_STEP_COUNT - 1 ? (
              <Button type="button" onClick={goNext}>
                {dict.common.next}
              </Button>
            ) : (
              <Button type="submit" disabled={status === "submitting"}>
                {status === "submitting" && (
                  <span
                    aria-hidden
                    className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory"
                  />
                )}
                {status === "submitting" ? t.submitting : t.submit}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}