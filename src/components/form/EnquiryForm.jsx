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
  MAX_IMAGES,
  MAX_TOTAL_IMAGE_BYTES,
  firstInvalidStep,
  getInitialValues,
  imageFileError,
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

let imageSeq = 0;

// A six-step dossier is long enough that an accidental refresh must not erase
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
  firstName: 4,
  lastName: 4,
  email: 4,
  phone: 4,
  contactMethod: 4,
  privacy: 4,
};
const SERVER_FIELD_ALIASES = {
  priceExpectation: "price",
  privacyAccepted: "privacy",
};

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
  onSuccessChange,
}) {
  const t = dict.sell;
  const { draft, setDraft } = useEnquiryDraft();
  const incomingPropertyType = resolveDossierPropertyType(initialPropertyType);
  const incomingChangesType = Boolean(
    incomingPropertyType &&
      draft?.values?.propertyType &&
      draft.values.propertyType !== incomingPropertyType,
  );

  const [values, setValues] = useState(() => {
    const initial = draft?.values ?? getInitialValues(locale);
    return incomingPropertyType
      ? { ...initial, propertyType: incomingPropertyType }
      : initial;
  });
  const [step, setStep] = useState(() =>
    incomingChangesType ? 0 : (draft?.step ?? 0),
  );
  const [images, setImages] = useState(() => draft?.images ?? []);
  const [imageError, setImageError] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  const submittingRef = useRef(false);
  const topRef = useRef(null);
  const hadProviderDraft = useRef(Boolean(draft));
  const [hydrated, setHydrated] = useState(false);

  // Keep the in-memory draft above the locale routes so a language switch keeps
  // it, and mirror the text portion to sessionStorage so a reload does too.
  useEffect(() => {
    setDraft({ values, step, images });
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ values, step }),
      );
    } catch {
      // Storage can be unavailable in private mode; the form still works.
    }
  }, [values, step, images, setDraft, hydrated]);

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
            // A new homepage selection starts at step one. Refreshing an
            // existing dossier keeps the step the visitor had reached.
            setStep(
              incomingPropertyType && restoredType !== incomingPropertyType
                ? 0
                : Math.min(Math.max(nextStep, 0), ENQUIRY_STEP_COUNT - 1),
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

  function clearStoredDraft() {
    try {
      window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Nothing to clean up when storage is unavailable.
    }
  }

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

  function addImages(fileList) {
    setImageError("");
    setImages((previous) => {
      const next = [...previous];
      let rejected = "";
      let totalBytes = next.reduce((total, image) => total + image.size, 0);
      for (const file of fileList) {
        if (next.length >= MAX_IMAGES) {
          rejected = t.upload.errors.count;
          break;
        }
        const problem = imageFileError(file);
        if (problem) {
          rejected = t.upload.errors[problem] ?? t.upload.errors.generic;
          continue;
        }
        if (totalBytes + file.size > MAX_TOTAL_IMAGE_BYTES) {
          rejected = t.upload.errors.totalSize;
          continue;
        }
        next.push({
          id: `img-${(imageSeq += 1)}`,
          file,
          name: file.name,
          size: file.size,
          preview: URL.createObjectURL(file),
        });
        totalBytes += file.size;
      }
      if (rejected) setImageError(rejected);
      return next;
    });
  }

  function removeImage(id) {
    setImageError("");
    setImages((previous) => {
      const target = previous.find((image) => image.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return previous.filter((image) => image.id !== id);
    });
  }

  // Track live object URLs so they can be released on unmount.
  const urlsRef = useRef(new Set());
  useEffect(() => {
    urlsRef.current = new Set(images.map((image) => image.preview));
  }, [images]);
  useEffect(
    () => () => {
      for (const url of urlsRef.current) URL.revokeObjectURL(url);
    },
    [],
  );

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
    setProgress(0);
    setServerError("");

    try {
      const payload = toPayload(values, locale);
      const response =
        images.length > 0
          ? await inquiries.createWithImages(
              payload,
              images.map((image) => image.file),
              setProgress,
            )
          : await inquiries.create(payload);

      const nextReference = response?.data?.reference ?? "";
      if (!nextReference) {
        // Never show a receipt without a real backend reference.
        setStatus("idle");
        setServerError(t.errors.server);
        scrollToTop();
        return;
      }

      for (const image of images) URL.revokeObjectURL(image.preview);
      setReference(nextReference);
      setStatus("success");
      setDraft(null);
      clearStoredDraft();
      onSuccessChange?.(true);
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
      } else if (
        error instanceof ApiError &&
        error.code === "TOTAL_UPLOAD_TOO_LARGE"
      ) {
        setStep(3);
        setImageError(t.upload.errors.totalSize);
      } else if (
        error instanceof ApiError &&
        (error.code === "FILE_TOO_LARGE" || error.status === 413)
      ) {
        setStep(3);
        setImageError(t.upload.errors.size);
      } else if (
        error instanceof ApiError &&
        error.code === "TOO_MANY_FILES"
      ) {
        setStep(3);
        setImageError(t.upload.errors.count);
      } else if (
        error instanceof ApiError &&
        error.code === "UNSUPPORTED_FILE_TYPE"
      ) {
        setStep(3);
        setImageError(t.upload.errors.type);
      } else if (error instanceof ApiError && error.status === 422) {
        setServerError(t.errors.invalid);
      } else if (
        images.length > 0 &&
        error instanceof ApiError &&
        error.status >= 500
      ) {
        setStep(3);
        setImageError(t.upload.errors.failed);
      } else {
        setServerError(t.errors.server);
      }
      scrollToTop();
    } finally {
      submittingRef.current = false;
    }
  }

  function resetForm() {
    for (const image of images) URL.revokeObjectURL(image.preview);
    setValues(getInitialValues(locale));
    setStep(0);
    setImages([]);
    setImageError("");
    setErrors({});
    setServerError("");
    setReference("");
    setStatus("idle");
    setDraft(null);
    clearStoredDraft();
    onSuccessChange?.(false);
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
          images={images}
          onReset={resetForm}
        />
      </div>
    );
  }

  const lastStep = step === ENQUIRY_STEP_COUNT - 1;
  const uploading = status === "submitting" && images.length > 0;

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
                      images={images}
                      imageError={imageError}
                      onAddImages={addImages}
                      onRemoveImage={removeImage}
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

              {uploading && (
                <div className="px-6 pb-5 sm:px-8" role="status" aria-live="polite">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{t.upload.uploading}</span>
                    <span className="tabular-nums">{progress}%</span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden bg-forest/10">
                    <div
                      className="h-full bg-terracotta transition-[width] duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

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
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" && (
                      <span
                        aria-hidden
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      />
                    )}
                    {uploading
                      ? `${t.upload.uploading} ${progress}%`
                      : status === "submitting"
                        ? t.submitting
                        : t.submit}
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
              images={images}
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
            images={images}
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
