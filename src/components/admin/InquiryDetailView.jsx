"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import StatusBadge from "@/components/admin/StatusBadge";
import en from "@/i18n/dictionaries/en";
import { API_BASE } from "@/lib/api";
import { STATUSES } from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatCurrency, formatDateTime } from "@/lib/utils";

function DetailRow({ label, value }) {
  return (
    <div className="grid gap-1 border-t border-forest/10 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </dt>
      <dd className="text-sm text-forest">{value || "—"}</dd>
    </div>
  );
}

function imageSrc(inquiryId, imageId) {
  return `${API_BASE}/api/admin/inquiries/${inquiryId}/images/${imageId}`;
}

function Lightbox({ images, index, onClose, onNavigate, inquiryId }) {
  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate(index - 1);
      if (event.key === "ArrowRight") onNavigate(index + 1);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onClose, onNavigate]);

  const image = images[index];
  if (!image) return null;

  return (
    <div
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
        <img
          src={imageSrc(inquiryId, image.id)}
          alt={image.originalName || "Property photograph"}
          className="max-h-full max-w-full object-contain"
        />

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
  const [noteDraft, setNoteDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [loaded, setLoaded] = useState({});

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

  async function saveStatus() {
    setSaving(true);
    setActionError("");
    try {
      const response = await admin.updateStatus(
        id,
        statusDraft,
        noteDraft.trim() || undefined,
      );
      setResult({ status: "ready", inquiry: response.data.inquiry });
      setNoteDraft("");
    } catch (error) {
      setActionError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function runConfirmedAction() {
    setSaving(true);
    setActionError("");
    try {
      await admin.remove(id, confirmAction === "delete");
      router.push("/admin/inquiries");
    } catch (error) {
      setActionError(error.message);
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
        {result.code === 404
          ? "This enquiry could not be found."
          : `Could not load the enquiry. ${result.error}`}{" "}
        <Link href="/admin/inquiries" className="underline">
          Back to enquiries
        </Link>
      </div>
    );
  }

  const inquiry = result.inquiry;
  const images = inquiry.images ?? [];
  const typeLabel = (group, value) => en.options[group]?.[value] ?? value;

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
            <h1 className="font-mono text-xl text-forest">{inquiry.reference}</h1>
            <StatusBadge status={inquiry.status} />
          </div>
          <p className="mt-2 text-sm text-muted">
            Submitted {formatDateTime(inquiry.createdAt, "en")}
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
          <h2 className="text-lg text-forest">Property photographs</h2>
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
                  className="group relative block aspect-[4/3] w-full overflow-hidden border border-forest/10 bg-stone"
                >
                  {!loaded[image.id] && (
                    <span className="absolute inset-0 animate-pulse bg-stone" />
                  )}
                  <img
                    src={imageSrc(inquiry.id, image.id)}
                    alt={image.originalName || "Property photograph"}
                    loading="lazy"
                    onLoad={() =>
                      setLoaded((previous) => ({
                        ...previous,
                        [image.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-forest/0 transition-colors group-hover:bg-forest/15" />
                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-forest/70 text-ivory opacity-0 transition-opacity group-hover:opacity-100">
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
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* 2–7. Property + seller detail */}
        <section className="lg:col-span-2">
          <h2 className="text-lg text-forest">Property</h2>
          <dl className="mt-2">
            <DetailRow
              label="Type"
              value={typeLabel("propertyType", inquiry.propertyType)}
            />
            <DetailRow label="Address" value={inquiry.address} />
            <DetailRow
              label="Location"
              value={`${inquiry.postalCode} ${inquiry.city}, ${inquiry.country}`}
            />
            <DetailRow label="Federal state" value={inquiry.federalState} />
            <DetailRow label="Residential units" value={inquiry.units} />
            <DetailRow
              label="Living area"
              value={inquiry.livingArea ? `${inquiry.livingArea} m²` : ""}
            />
            <DetailRow
              label="Plot area"
              value={inquiry.plotArea ? `${inquiry.plotArea} m²` : ""}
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
              value={
                inquiry.priceExpectation
                  ? formatCurrency(inquiry.priceExpectation, "en")
                  : ""
              }
            />
            <DetailRow label="Seller message" value={inquiry.message} />
          </dl>

          <h2 className="mt-10 text-lg text-forest">Seller contact</h2>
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

          <h2 className="mt-10 text-lg text-forest">Activity timeline</h2>
          <ol className="mt-4 border-l border-forest/15">
            <li className="relative pb-5 pl-5">
              <span className="absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-terracotta" />
              <p className="text-sm text-forest">Enquiry submitted</p>
              <p className="mt-0.5 text-xs text-muted">
                {formatDateTime(inquiry.createdAt, "en")}
                {inquiry.language ? ` · ${inquiry.language.toUpperCase()}` : ""}
              </p>
            </li>
            {(inquiry.notes ?? []).map((note, index) => (
              <li key={index} className="relative pb-5 pl-5">
                <span
                  className={
                    note.kind === "status"
                      ? "absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-terracotta"
                      : "absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-forest/40"
                  }
                />
                {note.kind === "status" && (
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-terracotta-deep">
                    Status
                  </p>
                )}
                <p className="text-sm text-forest">{note.text}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {note.authorEmail ? `${note.authorEmail} · ` : ""}
                  {formatDateTime(note.createdAt, "en")}
                </p>
              </li>
            ))}
            {inquiry.updatedAt &&
              inquiry.updatedAt !== inquiry.createdAt && (
                <li className="relative pl-5">
                  <span className="absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-forest/25" />
                  <p className="text-sm text-muted">Last updated</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {formatDateTime(inquiry.updatedAt, "en")}
                  </p>
                </li>
              )}
          </ol>
        </section>

        {/* 9. Status + 10. submission date + management */}
        <section>
          <div className="sticky top-24 space-y-4">
            <div className="border border-forest/10 bg-white p-5">
              <h2 className="text-lg text-forest">Manage</h2>

              <label
                htmlFor="status"
                className="mt-4 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted"
              >
                Status
              </label>
              <select
                id="status"
                value={statusDraft}
                onChange={(event) => setStatusDraft(event.target.value)}
                className="mt-1 h-11 w-full rounded-[2px] border border-forest/15 bg-white px-3 text-sm focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/15"
              >
                {STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {en.options.status[value]}
                  </option>
                ))}
              </select>

              <label
                htmlFor="note"
                className="mt-4 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted"
              >
                Add note (optional)
              </label>
              <textarea
                id="note"
                value={noteDraft}
                onChange={(event) => setNoteDraft(event.target.value)}
                rows={3}
                className="mt-1 w-full rounded-[2px] border border-forest/15 bg-white px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/15"
              />

              {actionError && (
                <p role="alert" className="mt-3 text-sm text-red-700">
                  {actionError}
                </p>
              )}

              <button
                type="button"
                onClick={saveStatus}
                disabled={saving}
                className="mt-4 h-11 w-full rounded-[2px] bg-forest text-sm font-medium text-ivory transition-colors hover:bg-forest-soft disabled:opacity-60"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>

              <div className="mt-6 space-y-2 border-t border-forest/10 pt-5">
                <button
                  type="button"
                  onClick={() => setConfirmAction("archive")}
                  className="h-11 w-full rounded-[2px] border border-forest/20 text-sm text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  Archive enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction("delete")}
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
                {formatDateTime(inquiry.updatedAt, "en")}
              </p>
            </div>
          </div>
        </section>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          inquiryId={inquiry.id}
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
          <div className="w-full max-w-sm border border-forest/10 bg-white p-6">
            <h3 className="text-lg text-forest">
              {confirmAction === "delete"
                ? "Delete this enquiry?"
                : "Archive this enquiry?"}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {confirmAction === "delete"
                ? "This permanently removes the enquiry and its photographs and cannot be undone."
                : "The enquiry will be marked as archived and hidden from the active workflow."}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={runConfirmedAction}
                disabled={saving}
                className={`h-11 flex-1 rounded-[2px] text-sm font-medium text-white disabled:opacity-60 ${
                  confirmAction === "delete"
                    ? "bg-red-700 hover:bg-red-800"
                    : "bg-forest hover:bg-forest-soft"
                }`}
              >
                {saving ? "Working…" : "Confirm"}
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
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