"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import StatusBadge from "@/components/admin/StatusBadge";
import en from "@/i18n/dictionaries/en";
import { STATUSES } from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatCurrency, formatDateTime } from "@/lib/utils";

function DetailRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1 border-t border-forest/10 py-3 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="w-48 shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
      </dt>
      <dd className="text-sm text-forest">{value || "—"}</dd>
    </div>
  );
}

export default function InquiryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [result, setResult] = useState({ status: "loading" });
  const [statusDraft, setStatusDraft] = useState("new");
  const [noteDraft, setNoteDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);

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
      <div className="text-sm text-muted">Loading enquiry…</div>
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
  const typeLabel = (group, value) => en.options[group]?.[value] ?? value;

  return (
    <div>
      <Link
        href="/admin/inquiries"
        className="text-sm text-muted transition-colors hover:text-forest"
      >
        ← Back to enquiries
      </Link>

      <div className="mt-4 flex flex-col gap-4 border-b border-forest/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-mono text-xl text-forest">
              {inquiry.reference}
            </h1>
            <StatusBadge status={inquiry.status} />
          </div>
          <p className="mt-2 text-sm text-muted">
            Submitted {formatDateTime(inquiry.createdAt, "en")}
            {inquiry.language ? ` · ${inquiry.language.toUpperCase()}` : ""}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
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
            <DetailRow
              label="Timeframe"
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
            <DetailRow label="Message" value={inquiry.message} />
          </dl>
        </section>

        <section>
          <h2 className="text-lg text-forest">Owner</h2>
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
        </section>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <h2 className="text-lg text-forest">Internal notes</h2>
          {inquiry.notes?.length ? (
            <ul className="mt-3 space-y-3">
              {inquiry.notes.map((note, index) => (
                <li
                  key={index}
                  className="border-l-2 border-gold/50 bg-white px-4 py-3"
                >
                  <p className="text-sm text-forest">{note.text}</p>
                  <p className="mt-1 text-xs text-muted">
                    {note.authorEmail ? `${note.authorEmail} · ` : ""}
                    {formatDateTime(note.createdAt, "en")}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">No notes yet.</p>
          )}
        </section>

        <section className="border border-forest/10 bg-white p-5">
          <h2 className="text-lg text-forest">Manage</h2>

          <label
            htmlFor="status"
            className="mt-4 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            Status
          </label>
          <select
            id="status"
            value={statusDraft}
            onChange={(event) => setStatusDraft(event.target.value)}
            className="mt-1 h-11 w-full rounded-[2px] border border-forest/20 bg-white px-3 text-sm focus:border-forest focus:outline-none"
          >
            {STATUSES.map((value) => (
              <option key={value} value={value}>
                {en.options.status[value]}
              </option>
            ))}
          </select>

          <label
            htmlFor="note"
            className="mt-4 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            Add note (optional)
          </label>
          <textarea
            id="note"
            value={noteDraft}
            onChange={(event) => setNoteDraft(event.target.value)}
            rows={3}
            className="mt-1 w-full rounded-[2px] border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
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
        </section>
      </div>

      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/50 px-4">
          <div className="w-full max-w-sm border border-forest/10 bg-white p-6">
            <h3 className="text-lg text-forest">
              {confirmAction === "delete"
                ? "Delete this enquiry?"
                : "Archive this enquiry?"}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {confirmAction === "delete"
                ? "This permanently removes the enquiry and cannot be undone."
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