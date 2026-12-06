"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { ApiError } from "@/lib/api";
import {
  ENQUIRY_STEP_COUNT,
  MAX_IMAGES,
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
import DossierPreview from "./DossierPreview";
import EnquiryStepFields from "./EnquiryStepFields";

let imageSeq = 0;

export default function EnquiryForm({ locale, dict }) {
  const t = dict.sell;
  const { draft, setDraft } = useEnquiryDraft();

  const [values, setValues] = useState(
    () => draft?.values ?? getInitialValues(locale),
  );
  const [step, setStep] = useState(() => draft?.step ?? 0);
  const [images, setImages] = useState(() => draft?.images ?? []);
  const [imageError, setImageError] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");
  const [photoCount, setPhotoCount] = useState(0);

  const submittingRef = useRef(false);
  const topRef = useRef(null);

  // Persist the draft above the locale routes so switching language keeps it.
  useEffect(() => {
    setDraft({ values, step, images });
  }, [values, step, images, setDraft]);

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
        next.push({
          id: `img-${(imageSeq += 1)}`,
          file,
          name: file.name,
          size: file.size,
          preview: URL.createObjectURL(file),
        });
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

      const uploaded = images.length;
      for (const image of images) URL.revokeObjectURL(image.preview);
      setPhotoCount(uploaded);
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
    for (const image of images) URL.revokeObjectURL(image.preview);
    setValues(getInitialValues(locale));
    setStep(0);
    setImages([]);
    setImageError("");
    setErrors({});
    setServerError("");
    setReference("");
    setPhotoCount(0);
    setStatus("idle");
    setDraft(null);
    scrollToTop();
  }

  if (status === "success") {
    return (
      <div
        ref={topRef}
        className="relative scroll-mt-28 border border-forest/15 bg-white p-7 shadow-soft sm:p-10"
      >
        <span aria-hidden className="pointer-events-none absolute -inset-px">
          <span className="absolute -left-1 -top-1 h-2.5 w-2.5 border-l border-t border-forest/40" />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 border-r border-t border-forest/40" />
          <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b border-l border-forest/40" />
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b border-r border-forest/40" />
        </span>

        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            <path
              d="m5 12 4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <p className="spec mt-6 text-terracotta-deep">
          {t.panel.kicker}
        </p>
        <h2 className="display-2 mt-3 text-forest">{t.success.title}</h2>
        <p className="lead mt-4 max-w-xl text-muted">{t.success.text}</p>

        {reference && (
          <div className="mt-8 border border-forest/15 bg-alabaster p-5">
            <p className="label text-muted">{t.success.referenceLabel}</p>
            <p className="mt-2 font-mono text-lg tracking-wide text-forest">
              {reference}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {t.success.referenceNote}
            </p>
          </div>
        )}

        {photoCount > 0 && (
          <p className="mt-4 text-xs text-muted">
            {t.success.imagesNote.replace("{count}", String(photoCount))}
          </p>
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

  const lastStep = step === ENQUIRY_STEP_COUNT - 1;
  const uploading = status === "submitting" && images.length > 0;

  return (
    <div ref={topRef} className="scroll-mt-28">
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
                            index === step
                              ? "text-terracotta"
                              : "text-muted",
                          )}
                        >
                          {entry.n}
                        </span>
                        <span
                          className={cn(
                            "hidden text-[0.65rem] font-semibold uppercase tracking-[0.14em] sm:inline",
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
                <div className="px-6 pb-5 sm:px-8">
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

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <DossierPreview
              values={values}
              images={images}
              dict={dict}
              onEdit={goToStep}
            />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted">
              {t.panel.helper}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
