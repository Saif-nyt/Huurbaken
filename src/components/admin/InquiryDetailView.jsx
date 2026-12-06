"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import StatusBadge from "@/components/admin/StatusBadge";
import en from "@/i18n/dictionaries/en";
import { API_BASE } from "@/lib/api";
import { STATUSES, statusLabel } from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatCurrency, formatDateTime } from "@/lib/utils";

function DetailRow({ label, value }) {
  if (value === null || value === undefined || value === "") return null;

  return (
    <div className="grid gap-1 border-t border-forest/10 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </dt>
      <dd className="min-w-0 break-words text-sm text-forest">{value}</dd>
    </div>
  );
}

function loadErrorMessage(code) {
  if (code === 401) return "Your admin session has expired. Sign in again to continue.";
  if (code === 403) return "This account does not have permission to view this enquiry.";
  if (code === 404) return "This enquiry could not be found.";
  return "The enquiry could not be loaded. Please try again.";
}

function actionErrorMessage(error, action) {
  if (error.status === 0) return "The API could not be reached. Check your connection and try again.";
  if (error.status === 401) return "Your admin session has expired. Sign in again to continue.";
  if (error.status === 403) return "This account does not have permission to make this change.";
  if (error.status === 404) return "This enquiry could not be found. Reload the page and try again.";
  if (error.status === 409) return "This enquiry changed elsewhere. Reload it before trying again.";
  if (error.status === 422) return "The submitted information could not be accepted. Review it and try again.";
  return `Could not ${action}. Please try again.`;
}

function imageSrc(inquiryId, imageId) {
  return `${API_BASE}/api/admin/inquiries/${inquiryId}/images/${imageId}`;
}

function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
  inquiryId,
  failed,
  onImageError,
}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const trigger = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(index - 1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(index + 1);
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = Array.from(
        dialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, [index, onClose, onNavigate]);

  const image = images[index];
  if (!image) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Property photograph"
      className="fixed inset-0 z-[60] flex flex-col bg-forest-deep/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-4 text-ivory sm:px-6">
        <p className="text-xs tracking-wide text-ivory/70">
          {index + 1} / {images.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-forest"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <path
              d="M6 6l12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4"
        onClick={(event) => event.stopPropagation()}
      >
        {failed ? (
          <p role="status" className="text-sm text-ivory/70">
            This photograph is currently unavailable.
          </p>
        ) : (
          <img
            src={imageSrc(inquiryId, image.id)}
            crossOrigin="use-credentials"
            alt={image.originalName || "Property photograph"}
            onError={() => onImageError(image.id)}
            className="max-h-full max-w-full object-contain"
          />
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onNavigate(index - 1)}
              disabled={index === 0}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-forest/60 text-ivory transition-colors hover:bg-ivory hover:text-forest disabled:opacity-30 sm:left-6"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="m15 5-7 7 7 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(index + 1)}
              disabled={index === images.length - 1}
              aria-label="Next image"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-forest/60 text-ivory transition-colors hover:bg-ivory hover:text-forest disabled:opacity-30 sm:right-6"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="m9 5 7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        )}
      </div>

      <div className="px-4 pb-6 text-center sm:px-6">
        <p className="text-xs text-ivory/55">
          {image.originalName}
          {image.size ? ` · ${Math.round(image.size / 1024)} KB` : ""}
        </p>
      </div>
    </div>
  );
}

export default function InquiryDetailView() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [result, setResult] = useState({ status: "loading" });
  const [statusDraft, setStatusDraft] = useState("new");
  const [statusNote, setStatusNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [newNote, setNewNote] = useState("");
  const [noteSaving, setNoteSaving] = useState(false);
  const [noteError, setNoteError] = useState("");
  const [noteNotice, setNoteNotice] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmStatus, setConfirmStatus] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [loaded, setLoaded] = useState({});
  const [failedImages, setFailedImages] = useState({});
  const confirmDialogRef = useRef(null);
  const confirmTriggerRef = useRef(null);
  const statusDialogRef = useRef(null);
  const statusTriggerRef = useRef(null);
  const statusCancelRef = useRef(null);

  useEffect(() => {
    if (!id) return undefined;
    let active = true;

    admin.get(id).then(
      (response) => {
        if (!active) return;
        setResult({ status: "ready", inquiry: response.data.inquiry });
        setStatusDraft(response.data.inquiry.status);
      },
      (error) => {
        if (active) {
          setResult({ status: "error", error, code: error.status });
        }
      },
    );

    return () => {
      active = false;
    };
  }, [id]);

  // The displayed status only ever changes from the server response, so a
  // failed save leaves the previous status in place.
  async function performSave() {
    setSaving(true);
    setActionError("");
    setNotice("");
    try {
      const response = await admin.updateStatus(
        id,
        statusDraft,
        statusNote.trim() || undefined,
      );
      setResult({ status: "ready", inquiry: response.data.inquiry });
      setStatusDraft(response.data.inquiry.status);
      setStatusNote("");
      setNotice(
        `Status saved: ${statusLabel(response.data.inquiry.status)}.`,
      );
      setConfirmStatus(false);
    } catch (error) {
      setActionError(actionErrorMessage(error, "save the status change"));
      setConfirmStatus(false);
    } finally {
      setSaving(false);
    }
  }

  function requestSave(trigger) {
    const inquiry = result.status === "ready" ? result.inquiry : null;
    if (!inquiry || saving || statusDraft === inquiry.status) return;
    const consequential =
      (statusDraft === "purchased" || statusDraft === "rejected") &&
      statusDraft !== inquiry.status;
    if (consequential) {
      statusTriggerRef.current = trigger;
      setConfirmStatus(true);
      return;
    }
    performSave();
  }

  async function submitNote() {
    const text = newNote.trim();
    if (!text) {
      setNoteError("Write a note before saving.");
      return;
    }
    setNoteSaving(true);
    setNoteError("");
    setNoteNotice("");
    try {
      const response = await admin.addNote(id, text);
      setResult({ status: "ready", inquiry: response.data.inquiry });
      setNewNote("");
      setNoteNotice("Note added.");
    } catch (error) {
      setNoteError(actionErrorMessage(error, "save the note"));
    } finally {
      setNoteSaving(false);
    }
  }

  function closeConfirm() {
    setConfirmAction(null);
    requestAnimationFrame(() => confirmTriggerRef.current?.focus());
  }

  function openConfirm(action, trigger) {
    confirmTriggerRef.current = trigger;
    setConfirmAction(action);
  }

  useEffect(() => {
    if (!confirmStatus) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    statusCancelRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setConfirmStatus(false);
        requestAnimationFrame(() => statusTriggerRef.current?.focus());
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = Array.from(
        statusDialogRef.current?.querySelectorAll(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      requestAnimationFrame(() => statusTriggerRef.current?.focus());
    };
  }, [confirmStatus]);

  useEffect(() => {
    if (!confirmAction) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeConfirm();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = Array.from(
        confirmDialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [confirmAction]);

  async function runConfirmedAction() {
    setSaving(true);
    setActionError("");
    try {
      await admin.remove(id, true);
      router.push("/admin/inquiries");
    } catch (error) {
      setActionError(actionErrorMessage(error, "delete this enquiry"));
      setSaving(false);
      setConfirmAction(null);
    }
  }

  if (result.status === "loading") {
    return (
      <div className="space-y-4">
        <div className="h-6 w-40 animate-pulse bg-forest/10" />
        <div className="h-64 animate-pulse border border-forest/10 bg-white" />
      </div>
    );
  }

  if (result.status === "error") {
    return (
      <div className="border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        <p>{loadErrorMessage(result.code)}</p>
        <Link
          href={result.code === 401 ? "/admin/login" : "/admin/inquiries"}
          className="mt-3 inline-block underline underline-offset-2"
        >
          {result.code === 401 ? "Sign in" : "Back to enquiries"}
        </Link>
      </div>
    );
  }

  const inquiry = result.inquiry;
  const images = inquiry.images ?? [];
  const typeLabel = (group, value) => en.options[group]?.[value] ?? value;
  const history = [...(inquiry.statusHistory ?? [])].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
  const internalNotes = (inquiry.notes ?? []).filter(
    (note) => note.kind !== "status",
  ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const lastUpdated = inquiry.updatedAt ?? inquiry.createdAt;
  const statusChanged = statusDraft !== inquiry.status;
  const location = [inquiry.postalCode, inquiry.city, inquiry.country]
    .filter(Boolean)
    .join(", ");

  return (
    <div>
      <Link
        href="/admin/inquiries"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-forest"
      >
        <span aria-hidden>←</span> Back to enquiries
      </Link>

      <div className="mt-4 flex flex-col gap-4 border-b border-forest/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="display-3 text-forest">
              {typeLabel("propertyType", inquiry.propertyType)}
            </h1>
            <StatusBadge status={inquiry.status} />
          </div>
          <p className="mt-2 font-mono text-sm text-forest">{inquiry.reference}</p>
          <p className="mt-1 text-sm text-muted">
            Submitted {formatDateTime(inquiry.createdAt, "en")} · Last updated{" "}
            {formatDateTime(lastUpdated, "en")}
            {inquiry.language ? ` · ${inquiry.language.toUpperCase()}` : ""}
            {images.length > 0
              ? ` · ${images.length} photo${images.length === 1 ? "" : "s"}`
              : ""}
          </p>
        </div>
      </div>

      {/* 1. Property photographs */}
      <section className="mt-8">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg text-forest">Property Images</h2>
          {images.length > 0 && (
            <span className="text-xs text-muted">{images.length} image(s)</span>
          )}
        </div>

        {images.length === 0 ? (
          <div className="mt-4 flex flex-col items-center justify-center border border-dashed border-forest/20 bg-white px-6 py-12 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-stone text-muted">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="M4 16l4.5-4.5a1 1 0 0 1 1.4 0L14 15m-2-2 1.6-1.6a1 1 0 0 1 1.4 0L20 16M4 6h16v12H4V6Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <p className="mt-3 text-sm text-muted">
              No photographs were uploaded with this enquiry.
            </p>
          </div>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((image, index) => (
              <li key={image.id}>
                <button
                  type="button"
                  onClick={() => setLightbox(index)}
                  disabled={Boolean(failedImages[image.id])}
                  aria-label={`View photograph ${index + 1} of ${images.length}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden border border-forest/10 bg-stone disabled:cursor-default"
                >
                  {!loaded[image.id] && !failedImages[image.id] && (
                    <span className="absolute inset-0 animate-pulse bg-stone" />
                  )}
                  {failedImages[image.id] ? (
                    <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-xs text-muted">
                      Photograph unavailable
                    </span>
                  ) : (
                    <>
                      <img
                        src={imageSrc(inquiry.id, image.id)}
                        crossOrigin="use-credentials"
                        alt={image.originalName || "Property photograph"}
                        loading="lazy"
                        onLoad={() =>
                          setLoaded((previous) => ({
                            ...previous,
                            [image.id]: true,
                          }))
                        }
                        onError={() =>
                          setFailedImages((previous) => ({
                            ...previous,
                            [image.id]: true,
                          }))
                        }
                        className="h-full w-full object-contain"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-forest/0 transition-colors group-hover:bg-forest/10" />
                      <span className="pointer-events-none absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-forest/70 text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                          <path
                            d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* 2–7. Property + seller detail */}
        <section className="lg:col-span-2">
          <h2 className="text-lg text-forest">Property Details</h2>
          <dl className="mt-2">
            <DetailRow
              label="Type"
              value={typeLabel("propertyType", inquiry.propertyType)}
            />
            <DetailRow label="Address" value={inquiry.address} />
            <DetailRow label="Location" value={location} />
            <DetailRow label="Federal state" value={inquiry.federalState} />
            <DetailRow label="Residential units" value={inquiry.units} />
            <DetailRow
              label="Living area"
              value={
                inquiry.livingArea !== null && inquiry.livingArea !== undefined
                  ? `${inquiry.livingArea} m²`
                  : ""
              }
            />
            <DetailRow
              label="Plot area"
              value={
                inquiry.plotArea !== null && inquiry.plotArea !== undefined
                  ? `${inquiry.plotArea} m²`
                  : ""
              }
            />
            <DetailRow label="Year built" value={inquiry.constructionYear} />
            <DetailRow
              label="Occupancy"
              value={typeLabel("occupancy", inquiry.occupancy)}
            />
            <DetailRow
              label="Condition"
              value={typeLabel("condition", inquiry.condition)}
            />
            <DetailRow label="Tenant information" value={inquiry.tenantInfo} />
            <DetailRow
              label="Selling timeframe"
              value={
                inquiry.timeframe
                  ? typeLabel("timeframe", inquiry.timeframe)
                  : ""
              }
            />
            <DetailRow
              label="Price expectation"
              value={inquiry.priceExpectation !== null && inquiry.priceExpectation !== undefined
                ? formatCurrency(inquiry.priceExpectation, "en")
                : ""}
            />
            <DetailRow label="Seller message" value={inquiry.message} />
          </dl>

          <h2 className="mt-10 text-lg text-forest">Owner Information</h2>
          <dl className="mt-2">
            <DetailRow
              label="Name"
              value={`${inquiry.firstName} ${inquiry.lastName}`}
            />
            <DetailRow
              label="Email"
              value={
                <a
                  href={`mailto:${inquiry.email}`}
                  className="text-forest underline underline-offset-2"
                >
                  {inquiry.email}
                </a>
              }
            />
            <DetailRow
              label="Phone"
              value={
                <a
                  href={`tel:${inquiry.phone}`}
                  className="text-forest underline underline-offset-2"
                >
                  {inquiry.phone}
                </a>
              }
            />
            <DetailRow
              label="Preferred contact"
              value={
                inquiry.contactMethod
                  ? typeLabel("contactMethod", inquiry.contactMethod)
                  : ""
              }
            />
            <DetailRow
              label="Privacy accepted"
              value={inquiry.privacyAccepted ? "Yes" : "No"}
            />
          </dl>

          <h2 className="mt-10 text-lg text-forest">Enquiry Activity</h2>
          {history.length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              No status changes recorded yet. Every later change is stored here
              with the administrator responsible and a timestamp.
            </p>
          ) : (
            <ol className="mt-4 border-l border-forest/15">
              {history.map((entry, index) => (
                <li
                  key={`${entry.createdAt}-${index}`}
                  className="relative pb-5 pl-5"
                >
                  <span className="absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-terracotta" />
                  <p className="text-sm text-forest">
                    <span className="text-muted">
                      {statusLabel(entry.previousStatus)}
                    </span>
                    <span aria-hidden className="px-1.5 text-muted">
                      →
                    </span>
                    <span className="font-medium">
                      {statusLabel(entry.newStatus)}
                    </span>
                  </p>
                  {entry.note && (
                    <p className="mt-1 text-sm text-forest/80">{entry.note}</p>
                  )}
                  <p className="mt-0.5 text-xs text-muted">
                    {entry.changedByEmail || entry.changedBy || "Administrator"}
                    {" · "}
                    {formatDateTime(entry.createdAt, "en")}
                  </p>
                </li>
              ))}
            </ol>
          )}

          <h2 className="mt-10 text-lg text-forest">Internal Notes</h2>
          {internalNotes.length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              No internal notes yet. Notes are visible to administrators only.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {internalNotes.map((note, index) => (
                <li
                  key={note._id ?? `${note.createdAt}-${index}`}
                  className="border border-forest/10 bg-white p-4"
                >
                  <p className="whitespace-pre-line text-sm text-forest">
                    {note.text}
                  </p>
                  <p className="mt-2 text-xs text-muted">
                    {note.authorEmail || "Administrator"}
                    {" · "}
                    {formatDateTime(note.createdAt, "en")}
                  </p>
                </li>
              ))}
            </ul>
          )}

          <label
            htmlFor="new-note"
            className="mt-5 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Add internal note
          </label>
          <textarea
            id="new-note"
            value={newNote}
            onChange={(event) => setNewNote(event.target.value)}
            rows={3}
            maxLength={1000}
            className="mt-1 w-full rounded-[2px] border border-forest/15 bg-white px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/15"
          />
          {noteError && (
            <p role="alert" className="mt-2 text-sm text-red-700">
              {noteError}
            </p>
          )}
          {noteNotice && (
            <p role="status" className="mt-2 text-sm text-forest">
              {noteNotice}
            </p>
          )}
          <button
            type="button"
            onClick={submitNote}
            disabled={noteSaving}
            className="mt-3 h-10 rounded-[2px] border border-forest/20 px-4 text-sm text-forest transition-colors hover:bg-forest hover:text-ivory disabled:opacity-50"
          >
            {noteSaving ? "Saving note…" : "Save note"}
          </button>
        </section>

        {/* 9. Status + 10. submission date + management */}
        <section>
          <div className="sticky top-24 space-y-4">
            <div className="border border-forest/10 bg-white p-5">
              <h2 className="text-lg text-forest">Update status</h2>

              <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Current status
              </p>
              <div className="mt-1">
                <StatusBadge status={inquiry.status} />
              </div>

              <label
                htmlFor="status"
                className="mt-4 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted"
              >
                New status
              </label>
              <select
                id="status"
                value={statusDraft}
                onChange={(event) => setStatusDraft(event.target.value)}
                className="mt-1 h-11 w-full rounded-[2px] border border-forest/15 bg-white px-3 text-sm focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/15"
              >
                {STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {statusLabel(value)}
                  </option>
                ))}
              </select>

              <label
                htmlFor="status-note"
                className="mt-4 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted"
              >
                Note (optional)
              </label>
              <textarea
                id="status-note"
                value={statusNote}
                onChange={(event) => setStatusNote(event.target.value)}
                rows={3}
                maxLength={1000}
                className="mt-1 w-full rounded-[2px] border border-forest/15 bg-white px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/15"
              />

              {actionError && (
                <p role="alert" className="mt-3 text-sm text-red-700">
                  {actionError}
                </p>
              )}
              {notice && (
                <p role="status" className="mt-3 text-sm text-forest">
                  {notice}
                </p>
              )}

              <button
                type="button"
                onClick={(event) => requestSave(event.currentTarget)}
                disabled={saving || !statusChanged}
                aria-busy={saving}
                className="mt-4 h-11 w-full rounded-[2px] bg-forest text-sm font-medium text-ivory transition-colors hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving…" : "Save Changes"}
              </button>
              <p className="mt-2 text-xs text-muted">
                Last updated {formatDateTime(lastUpdated, "en")}
              </p>

              <div className="mt-6 border-t border-forest/10 pt-5">
                <button
                  type="button"
                  onClick={(event) => openConfirm("delete", event.currentTarget)}
                  className="h-11 w-full rounded-[2px] border border-red-300 text-sm text-red-700 transition-colors hover:bg-red-700 hover:text-white"
                >
                  Delete permanently
                </button>
              </div>
            </div>

            <div className="border border-forest/10 bg-white p-5 text-sm">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Submitted
              </p>
              <p className="mt-1 text-forest">
                {formatDateTime(inquiry.createdAt, "en")}
              </p>
              <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Last updated
              </p>
              <p className="mt-1 text-forest">
                {formatDateTime(lastUpdated, "en")}
              </p>
            </div>
          </div>
        </section>
      </div>

      {confirmStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/60 p-4">
          <div
            ref={statusDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="status-confirm-title"
            aria-describedby="status-confirm-description"
            className="w-full max-w-md border border-forest/10 bg-white p-6 shadow-lift"
          >
            <h2 id="status-confirm-title" className="text-lg text-forest">
              Confirm status change
            </h2>
            <p id="status-confirm-description" className="mt-3 text-sm text-muted">
              Mark {inquiry.reference} as{" "}
              <strong className="text-forest">{statusLabel(statusDraft)}</strong>?
              {" "}This is a consequential change and is recorded in the status
              history.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={performSave}
                disabled={saving}
                className="h-11 flex-1 rounded-[2px] bg-forest text-sm font-medium text-ivory transition-colors hover:bg-forest-soft disabled:opacity-60"
              >
                {saving ? "Saving…" : "Confirm"}
              </button>
              <button
                type="button"
                ref={statusCancelRef}
                onClick={() => setConfirmStatus(false)}
                disabled={saving}
                className="h-11 flex-1 rounded-[2px] border border-forest/20 text-sm text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          inquiryId={inquiry.id}
          failed={Boolean(failedImages[images[lightbox]?.id])}
          onImageError={(imageId) =>
            setFailedImages((previous) => ({ ...previous, [imageId]: true }))
          }
          onClose={() => setLightbox(null)}
          onNavigate={(next) =>
            setLightbox((current) => {
              if (next < 0 || next > images.length - 1) return current;
              return next;
            })
          }
        />
      )}

      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/60 px-4">
          <div
            ref={confirmDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-confirm-title"
            aria-describedby="admin-confirm-desc"
            className="w-full max-w-sm border border-forest/10 bg-white p-6"
          >
            <h3 id="admin-confirm-title" className="text-lg text-forest">
              Delete this enquiry?
            </h3>
            <p id="admin-confirm-desc" className="mt-2 text-sm text-muted">
              This permanently removes the enquiry and its photographs and
              cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={runConfirmedAction}
                disabled={saving}
                className="h-11 flex-1 rounded-[2px] bg-red-700 text-sm font-medium text-white hover:bg-red-800 disabled:opacity-60"
              >
                {saving ? "Working…" : "Confirm"}
              </button>
              <button
                type="button"
                autoFocus
                onClick={closeConfirm}
                className="h-11 flex-1 rounded-[2px] border border-forest/20 text-sm text-forest"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}