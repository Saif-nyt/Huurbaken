"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { ApiError } from "@/lib/api";
import {
  dossierTypeSlug,
  resolveDossierPropertyType,
} from "@/lib/constants";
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
import DossierConfirmation from "./DossierConfirmation";
import DossierPreview from "./DossierPreview";
import EnquiryStepFields from "./EnquiryStepFields";

// A five-step dossier is long enough that an accidental refresh must not erase
// everything. Only text values and the current step are stored (never files),
// in sessionStorage so the draft disappears when the tab is closed.
const DRAFT_STORAGE_KEY = "huurbaken:dossier-draft:v1";
const SERVER_FIELD_STEP = {
  propertyType: 0,
  address: 0,
  postalCode: 0,
  city: 0,
  federalState: 0,
  country: 0,
  units: 1,
  livingArea: 1,
  plotArea: 1,
  constructionYear: 1,
  occupancy: 1,
  condition: 1,
  tenantInfo: 1,
  timeframe: 2,
  price: 2,
  message: 2,
  firstName: 3,
  lastName: 3,
  email: 3,
  phone: 3,
  contactMethod: 3,
  privacy: 3,
};
const SERVER_FIELD_ALIASES = {
  priceExpectation: "price",
  privacyAccepted: "privacy",
};

function clearStoredDraft() {
  try {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Nothing to clean up when storage is unavailable.
  }
}

function mapServerFieldErrors(details, message) {
  const errors = {};
  let step = null;
  for (const field of Object.keys(details ?? {})) {
    const formField = SERVER_FIELD_ALIASES[field] ?? field;
    if (!Object.hasOwn(SERVER_FIELD_STEP, formField)) continue;
    errors[formField] = message;
    if (step === null) step = SERVER_FIELD_STEP[formField];
  }
  return { errors, step };
}

export default function EnquiryForm({
  locale,
  dict,
  initialPropertyType = "",
}) {
  const t = dict.sell;
  const { draft, setDraft, submission, setSubmission } = useEnquiryDraft();
  const incomingPropertyType = resolveDossierPropertyType(initialPropertyType);
  const incomingChangesType = Boolean(
    incomingPropertyType &&
      draft?.values?.propertyType &&
      draft.values.propertyType !== incomingPropertyType,
  );

  const [values, setValues] = useState(() => {
    const initial =
      submission?.values ?? draft?.values ?? getInitialValues(locale);
    if (submission?.values) return submission.values;
    return incomingPropertyType
      ? { ...initial, propertyType: incomingPropertyType }
      : initial;
  });
  const [step, setStep] = useState(() =>
    incomingChangesType ? 0 : (draft?.step ?? 0),
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(submission ? "success" : "checking");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState(submission?.reference ?? "");
  const [resetError, setResetError] = useState("");
  const [resetting, setResetting] = useState(false);

  const submittingRef = useRef(false);
  const skipSubmissionLookupRef = useRef(false);
  const topRef = useRef(null);
  const hadProviderDraft = useRef(Boolean(draft));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (submission) {
      setDraft(null);
      clearStoredDraft();
      return;
    }
    if (skipSubmissionLookupRef.current) {
      skipSubmissionLookupRef.current = false;
      return;
    }

    let cancelled = false;
    inquiries
      .current()
      .then((response) => {
        if (cancelled) return;
        const inquiry = response?.data?.inquiry;
        if (!inquiry?.reference) {
          throw new Error("The current enquiry response is invalid.");
        }

        const restoredValues = {
          ...getInitialValues(locale),
          propertyType: inquiry.propertyType ?? "",
          address: inquiry.address ?? "",
          postalCode: inquiry.postalCode ?? "",
          city: inquiry.city ?? "",
          livingArea: inquiry.livingArea ?? "",
        };
        const restoredSubmission = {
          reference: inquiry.reference,
          values: restoredValues,
        };
        setSubmission(restoredSubmission);
        setValues(restoredValues);
        setReference(inquiry.reference);
        setStatus("success");
        setDraft(null);
        clearStoredDraft();
      })
      .catch((error) => {
        if (cancelled) return;
        if (error instanceof ApiError && error.status === 404) {
          setStatus("idle");
          return;
        }
        setStatus("load-error");
        setServerError(
          error instanceof ApiError && error.status === 0
            ? t.errors.network
            : t.errors.server,
        );
      });

    return () => {
      cancelled = true;
    };
  }, [
    submission,
    setDraft,
    setSubmission,
    locale,
    t.errors.network,
    t.errors.server,
  ]);

  // Keep the in-memory draft above the locale routes so a language switch keeps
  // it, and mirror the text portion to sessionStorage so a reload does too.
  useEffect(() => {
    setDraft({ values, step });
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ values, step }),
      );
    } catch {
      // Storage can be unavailable in private mode; the form still works.
    }
  }, [values, step, setDraft, hydrated]);

  // Restore once on mount. A provider draft is always newer than storage and
  // wins when the visitor switches language mid-flow.
  useEffect(() => {
    if (!hadProviderDraft.current) {
      try {
        const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
        const stored = raw ? JSON.parse(raw) : null;
        if (stored?.values && typeof stored.values === "object") {
          const base = getInitialValues(locale);
          const restored = {};
          for (const key of Object.keys(base)) {
            if (stored.values[key] !== undefined) restored[key] = stored.values[key];
          }
          const restoredType = restored.propertyType ?? "";
          // One-time rehydration from an external store. The server has no
          // access to sessionStorage, so this necessarily happens after mount.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setValues({
            ...base,
            ...restored,
            ...(incomingPropertyType
              ? { propertyType: incomingPropertyType }
              : {}),
          });
          const nextStep = Number(stored.step);
          if (Number.isInteger(nextStep)) {
            const migratedStep =
              nextStep >= 5 ? nextStep - 1 : nextStep >= 3 ? 3 : nextStep;
            setStep(
              incomingPropertyType && restoredType !== incomingPropertyType
                ? 0
                : Math.min(
                    Math.max(migratedStep, 0),
                    ENQUIRY_STEP_COUNT - 1,
                  ),
            );
          }
        }
      } catch {
        // Ignore malformed drafts and start clean.
      }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the URL in step with the form without triggering a client navigation.
  // A refresh, a shared link and browser history therefore all resolve to the
  // same preselected property type.
  useEffect(() => {
    if (!hydrated) return;
    const slug = dossierTypeSlug(values.propertyType);
    const url = new URL(window.location.href);
    const current = url.searchParams.get("type") ?? "";
    if (slug === current) return;
    if (slug) url.searchParams.set("type", slug);
    else url.searchParams.delete("type");
    window.history.replaceState(window.history.state, "", url);
  }, [values.propertyType, hydrated]);

  // On success the form is replaced by the confirmation document. Move to it
  // and give the document heading focus without yanking the visual position.
  useEffect(() => {
    if (status !== "success") return undefined;
    const frame = requestAnimationFrame(() => {
      scrollToTop();
      document
        .getElementById("confirmation-title")
        ?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [status]);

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

  function goToStep(index) {
    if (status === "submitting") return;
    setErrors({});
    setServerError("");
    setStep(Math.max(0, Math.min(index, ENQUIRY_STEP_COUNT - 1)));
    scrollToTop();
  }

  function goNext(event) {
    // The footer button switches from type="button" to type="submit" on the
    // review step. React reuses the same DOM node, so prevent the click's
    // default action before that swap happens — otherwise entering the review
    // step would submit the form immediately.
    event?.preventDefault();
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
    if (submittingRef.current || status !== "idle") return;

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
      const payload = toPayload(values, locale);
      const response = await inquiries.create(payload);

      const nextReference = response?.data?.reference ?? "";
      if (!nextReference) {
        // Never show a receipt without a real backend reference.
        setStatus("idle");
        setServerError(t.errors.server);
        scrollToTop();
        return;
      }

      setReference(nextReference);
      setSubmission({ reference: nextReference, values });
      setStatus("success");
      setDraft(null);
      clearStoredDraft();
    } catch (error) {
      setStatus("idle");
      if (error instanceof ApiError && error.status === 0) {
        setServerError(t.errors.network);
      } else if (error instanceof ApiError && error.status === 429) {
        setServerError(t.errors.rate);
      } else if (error instanceof ApiError && error.code === "VALIDATION_ERROR") {
        const mapped = mapServerFieldErrors(
          error.details,
          t.validation.invalidField,
        );
        if (Object.keys(mapped.errors).length > 0) {
          setErrors(mapped.errors);
          setStep(mapped.step);
          setServerError(t.validation.summary);
        } else {
          setServerError(t.errors.invalid);
        }
      } else if (error instanceof ApiError && error.status === 422) {
        setServerError(t.errors.invalid);
      } else {
        setServerError(t.errors.server);
      }
      scrollToTop();
    } finally {
      submittingRef.current = false;
    }
  }

  async function resetForm() {
    if (resetting) return;
    setResetting(true);
    setResetError("");
    try {
      await inquiries.clearCurrent();
    } catch (error) {
      setResetError(
        error instanceof ApiError && error.status === 0
          ? t.errors.network
          : t.errors.server,
      );
      setResetting(false);
      return;
    }

    setValues(getInitialValues(locale));
    setStep(0);
    setErrors({});
    setServerError("");
    setReference("");
    setStatus("idle");
    setDraft(null);
    skipSubmissionLookupRef.current = true;
    setSubmission(null);
    clearStoredDraft();
    setResetting(false);
    scrollToTop();
  }

  if (status === "success") {
    return (
      <div ref={topRef} className="scroll-mt-24">
        <DossierConfirmation
          locale={locale}
          dict={dict}
          reference={reference}
          values={values}
          onReset={resetForm}
          resetError={resetError}
          resetting={resetting}
        />
      </div>
    );
  }

  const lastStep = step === ENQUIRY_STEP_COUNT - 1;

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="border border-forest/15 bg-white shadow-soft">
            <div className="border-b border-forest/15 px-6 py-6 sm:px-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="spec text-muted">{t.panel.kicker}</p>
                <p className="spec text-terracotta-deep">
                  {String(step + 1).padStart(2, "0")} /{" "}
                  {String(ENQUIRY_STEP_COUNT).padStart(2, "0")}
                </p>
              </div>

              <ol className="mt-5 flex gap-1.5 sm:gap-2">
                {t.steps.map((entry, index) => (
                  <li key={entry.n} className="flex-1">
                    <button
                      type="button"
                      onClick={() => goToStep(index)}
                      aria-current={index === step ? "step" : undefined}
                      aria-label={`${entry.n} ${entry.title}`}
                      className="group block w-full text-left"
                    >
                      <span
                        className={cn(
                          "block h-1 w-full transition-colors duration-300",
                          index <= step ? "bg-terracotta" : "bg-forest/12",
                          index < step && "group-hover:bg-terracotta-deep",
                        )}
                      />
                      <span className="mt-3 flex items-baseline gap-2">
                        <span
                          className={cn(
                            "font-serif text-sm",
                            index === step ? "text-terracotta-deep" : "text-muted",
                          )}
                        >
                          {entry.n}
                        </span>
                        <span
                          className={cn(
                            "hidden text-[0.62rem] font-semibold uppercase tracking-[0.14em] sm:inline",
                            index === step ? "text-forest" : "text-muted",
                          )}
                        >
                          {entry.short}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="px-6 py-7 sm:px-8 sm:py-9">
                <div key={step} className="step-in">
                  <p className="label text-terracotta-deep">
                    {dict.common.step} {step + 1} {dict.common.of}{" "}
                    {ENQUIRY_STEP_COUNT}
                  </p>
                  <h2 className="mt-3 text-2xl text-forest sm:text-3xl">
                    {t.steps[step].title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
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
                      onEditStep={goToStep}
                    />
                  </div>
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
                      disabled={status === "submitting"}
                      className="text-sm font-medium text-forest transition-colors hover:text-terracotta-deep disabled:opacity-50"
                    >
                      ← {dict.common.previous}
                    </button>
                  ) : (
                    <span className="text-xs text-muted">{t.introText}</span>
                  )}
                </div>

                {!lastStep ? (
                  <Button type="button" onClick={goNext}>
                    {dict.common.next}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="accent"
                    disabled={status !== "idle"}
                  >
                    {status === "submitting" && (
                      <span
                        aria-hidden
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      />
                    )}
                    {status === "submitting" ? t.submitting : t.submit}
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>

        <aside className="hidden lg:col-span-5 lg:block">
          <div className="no-scrollbar lg:sticky lg:top-28 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto lg:pr-1">
            <DossierPreview
              values={values}
              dict={dict}
              locale={locale}
              onEdit={goToStep}
            />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted">
              {t.panel.helper}
            </p>
          </div>
        </aside>
      </div>

      {/* The form comes first on small screens; the live document stays
          available as a disclosure once the current step has been read. */}
      <details className="group mt-6 border border-forest/15 bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
          <span className="min-w-0">
            <span className="spec block text-muted">{t.panel.kicker}</span>
            <span className="mt-1 block font-serif text-lg text-forest">
              {t.panel.profile}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2 whitespace-nowrap spec text-terracotta-deep">
            {t.panel.live}
            <span
              aria-hidden
              className="text-base leading-none transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </span>
        </summary>
        <div className="border-t border-forest/10 p-3">
          <DossierPreview
            values={values}
            dict={dict}
            locale={locale}
            onEdit={(index) => {
              goToStep(index);
              topRef.current?.scrollIntoView({ block: "start" });
            }}
          />
        </div>
      </details>
    </div>
  );
}
