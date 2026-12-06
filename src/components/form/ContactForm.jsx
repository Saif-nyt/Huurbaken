"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { isValidEmail } from "@/lib/utils";
import { contact } from "@/lib/services";
import { Field, Input, Textarea } from "./Field";

const DRAFT_KEY = "huurbaken-contact-draft";
const EMPTY_VALUES = { name: "", email: "", subject: "", message: "" };

function readDraft() {
  if (typeof window === "undefined") return EMPTY_VALUES;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY_VALUES;
    const draft = JSON.parse(raw);
    return {
      name: typeof draft.name === "string" ? draft.name : "",
      email: typeof draft.email === "string" ? draft.email : "",
      subject: typeof draft.subject === "string" ? draft.subject : "",
      message: typeof draft.message === "string" ? draft.message : "",
    };
  } catch {
    return EMPTY_VALUES;
  }
}

export default function ContactForm({ dict, locale }) {
  const t = dict.contact;
  const validation = dict.sell.validation;
  const [values, setValues] = useState(readDraft);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    try {
      if (Object.values(values).some((value) => value.trim())) {
        window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(values));
      } else {
        window.sessionStorage.removeItem(DRAFT_KEY);
      }
    } catch {
      // Draft persistence is an enhancement, not a submission requirement.
    }
  }, [values]);

  function handleChange(key, value) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = validation.required;
    if (!values.email.trim()) nextErrors.email = validation.required;
    else if (!isValidEmail(values.email)) nextErrors.email = validation.email;
    if (!values.message.trim()) nextErrors.message = validation.required;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = ["name", "email", "message"].find(
        (key) => nextErrors[key],
      );
      requestAnimationFrame(() => {
        document.getElementById(firstInvalid)?.focus();
      });
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      await contact.send({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim() || undefined,
        message: values.message.trim(),
        language: locale,
      });
      setStatus("success");
      setValues(EMPTY_VALUES);
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Nothing to clean up when storage is unavailable.
      }
    } catch {
      setStatus("idle");
      setServerError(t.formError);
    }
  }

  if (status === "success") {
    return (
      <div className="border border-forest/15 bg-white p-7 shadow-soft sm:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="m5 12 4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2 className="mt-5 text-2xl text-forest">{t.formSuccessTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {t.formSuccessText}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-forest/15 bg-white p-6 shadow-soft sm:p-8"
    >
      <h2 className="text-2xl text-forest">{t.formTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{t.formText}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label={t.formName} required error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => handleChange("name", event.target.value)}
            error={errors.name}
          />
        </Field>

        <Field id="email" label={t.formEmail} required error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => handleChange("email", event.target.value)}
            error={errors.email}
          />
        </Field>

        <Field
          id="subject"
          label={t.formSubject}
          error={errors.subject}
          className="sm:col-span-2"
        >
          <Input
            id="subject"
            name="subject"
            value={values.subject}
            onChange={(event) => handleChange("subject", event.target.value)}
            error={errors.subject}
          />
        </Field>

        <Field
          id="message"
          label={t.formMessage}
          required
          error={errors.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="message"
            name="message"
            value={values.message}
            onChange={(event) => handleChange("message", event.target.value)}
            error={errors.message}
          />
        </Field>
      </div>

      {serverError && (
        <p
          role="alert"
          className="mt-5 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {serverError}
        </p>
      )}

      <div className="mt-6">
        <Button type="submit" variant="accent" disabled={status === "submitting"}>
          {status === "submitting" && (
            <span
              aria-hidden
              className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory"
            />
          )}
          {status === "submitting" ? dict.common.sending : t.formSubmit}
        </Button>
      </div>
    </form>
  );
}