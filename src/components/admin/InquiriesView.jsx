"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import StatusBadge from "@/components/admin/StatusBadge";
import en from "@/i18n/dictionaries/en";
import {
  PROPERTY_TYPES,
  STATUSES,
  SUBMISSION_RANGES,
  statusLabel,
  submissionRangeFrom,
} from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatDate } from "@/lib/utils";

const control =
  "h-11 rounded-[2px] border border-forest/15 bg-white px-3 text-sm text-ink transition-colors focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/15";

export default function InquiriesView() {
  const router = useRouter();
  // The dashboard stats link here with ?status=…; the search param is the
  // source of truth so a shortcut works even while this view is mounted.
  const searchParams = useSearchParams();
  const urlStatus = searchParams.get("status") || "";
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [statusState, setStatus] = useState(urlStatus);
  // The URL wins over local state, so a dashboard shortcut always applies.
  const status = urlStatus || statusState;
  const [propertyType, setPropertyType] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ status: "loading" });
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [notice, setNotice] = useState("");

  const hasFilters = Boolean(
    debouncedQuery || status || propertyType || submitted || sort !== "newest",
  );

  // The dashboard shortcut lives in the URL; any explicit filter choice
  // replaces it, so the list never silently keeps an unrequested filter.
  function clearStatusShortcut() {
    if (!urlStatus) return;
    setStatus("");
    router.replace("/admin/inquiries");
  }

  function resetFilters() {
    setQuery("");
    setDebouncedQuery("");
    setStatus("");
    setPropertyType("");
    setSubmitted("");
    setSort("newest");
    setPage(1);
    clearStatusShortcut();
  }

  async function handleExport() {
    setExporting(true);
    setExportError("");
    try {
      await admin.exportCsv({
        q: debouncedQuery || undefined,
        status: status || undefined,
        propertyType: propertyType || undefined,
        submitted: submitted || undefined,
      });
    } catch (error) {
      setExportError(error.message);
    } finally {
      setExporting(false);
    }
  }

  async function handleStatusChange(item, nextStatus) {
    if (nextStatus === item.status || updatingId) return;
    setUpdatingId(item.id);
    setNotice("");
    try {
      const response = await admin.updateStatus(item.id, nextStatus);
      const updated = response.data.inquiry;
      setResult((previous) => {
        if (previous.status !== "ready") return previous;
        return {
          ...previous,
          items: previous.items.map((row) =>
            row.id === item.id ? { ...row, status: updated.status } : row,
          ),
        };
      });
      setNotice(`Status updated to ${statusLabel(nextStatus)}.`);
      window.setTimeout(() => setNotice(""), 3000);
    } catch (error) {
      setNotice("");
      setExportError(error.message);
      window.setTimeout(() => setExportError(""), 4000);
    } finally {
      setUpdatingId(null);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let active = true;

    admin
      .list({
        q: debouncedQuery || undefined,
        status: status || undefined,
        propertyType: propertyType || undefined,
        submitted: submitted || undefined,
        sort,
        page,
        limit: 12,
      })
      .then((response) => {
        if (active) {
          setResult({
            status: "ready",
            items: response.data.items,
            pagination: response.data.pagination,
          });
        }
      })
      .catch((error) => {
        if (active) setResult({ status: "error", error: error.message });
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery, status, propertyType, submitted, sort, page]);

  const typeLabel = (value) => en.options.propertyType[value] ?? value;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.63rem] font-semibold uppercase tracking-[0.2em] text-muted">
            Acquisition console
          </p>
          <h1 className="display-2 mt-2 text-forest">Enquiries</h1>
          <p className="mt-2 text-sm text-muted">
            Search, filter and open submitted property enquiries.
          </p>
        </div>
        {result.status === "ready" && (
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="text-sm text-muted">
              <span className="font-serif text-2xl text-forest">
                {result.pagination.total}
              </span>{" "}
              enquir{result.pagination.total === 1 ? "y" : "ies"}
            </p>
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting || result.pagination.total === 0}
              className="inline-flex h-10 items-center gap-2 border border-forest/20 px-4 text-sm text-forest transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-40"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {exporting ? "Exporting…" : "Export CSV"}
            </button>
            {exportError && (
              <p role="alert" className="text-xs text-red-700">
                {exportError}
              </p>
            )}
            {notice && (
              <p role="status" className="text-xs text-forest">
                {notice}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (event.target.value.trim()) clearStatusShortcut();
          }}
          placeholder="Search name, email, city, reference…"
          aria-label="Search enquiries"
          className={`${control} sm:col-span-2`}
        />
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
            if (urlStatus) router.replace("/admin/inquiries");
          }}
          aria-label="Filter by status"
          className={control}
        >
          <option value="">All statuses</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>
              {statusLabel(value)}
            </option>
          ))}
        </select>
        <select
          value={propertyType}
          onChange={(event) => {
            setPropertyType(event.target.value);
            setPage(1);
          }}
          aria-label="Filter by property type"
          className={control}
        >
          <option value="">All property types</option>
          {PROPERTY_TYPES.map((value) => (
            <option key={value} value={value}>
              {en.options.propertyType[value]}
            </option>
          ))}
        </select>
        <select
          value={submitted}
          onChange={(event) => {
            setSubmitted(event.target.value);
            setPage(1);
          }}
          aria-label="Filter by submission date"
          className={control}
        >
          <option value="">Any submission date</option>
          {SUBMISSION_RANGES.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => {
            setSort(event.target.value);
            setPage(1);
          }}
          aria-label="Sort"
          className={control}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <button
          type="button"
          onClick={resetFilters}
          disabled={!hasFilters}
          className="h-11 justify-self-start rounded-[2px] px-1 text-sm text-forest underline underline-offset-4 transition-colors hover:text-terracotta-deep disabled:opacity-40 disabled:underline-none sm:justify-self-end"
        >
          Clear filters
        </button>
      </div>

      {result.status === "loading" && (
        <div className="mt-6 space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse border border-forest/10 bg-white"
            />
          ))}
        </div>
      )}

      {result.status === "error" && (
        <div className="mt-6 border border-red-200 bg-red-50 p-6 text-sm text-red-800">
          Could not load enquiries. {result.error}
        </div>
      )}

      {result.status === "ready" && result.items.length === 0 && (
        <div className="mt-6 border border-dashed border-forest/20 bg-white p-12 text-center">
          <p className="text-sm text-muted">
            No enquiries match the current filters.
          </p>
        </div>
      )}

      {result.status === "ready" && result.items.length > 0 && (
        <>
          {/* Desktop table */}
          <div className="mt-6 hidden overflow-hidden border border-forest/10 bg-white sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone/60 text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Reference</th>
                  <th className="px-4 py-3 font-semibold">Property</th>
                  <th className="px-4 py-3 font-semibold">Location</th>
                  <th className="px-4 py-3 font-semibold">Owner</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Photos</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {result.items.map((item) => (
                  <tr
                    key={item.id}
                    className="group relative cursor-pointer border-t border-forest/10 transition-colors hover:bg-alabaster focus-within:bg-alabaster/70"
                  >
                    <td className="px-4 py-3 font-mono text-xs">
                      {/* The link covers the whole row, so anywhere on it opens
                          the enquiry while the status control stays usable. */}
                      <Link
                        href={`/admin/inquiries/${item.id}`}
                        className="absolute inset-0 z-0 rounded-[1px] text-forest underline decoration-forest/25 underline-offset-4 hover:text-terracotta-deep hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta"
                        aria-label={`Open enquiry ${item.reference} for ${item.firstName} ${item.lastName}`}
                      >
                        <span className="sr-only">{item.reference}</span>
                      </Link>
                      <span aria-hidden="true" className="underline decoration-forest/25 underline-offset-4">
                        {item.reference}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-forest">
                      {typeLabel(item.propertyType)}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {item.postalCode} {item.city}
                    </td>
                    <td className="px-4 py-3 text-forest">
                      {item.firstName} {item.lastName}
                    </td>
                    <td className="relative px-4 py-3">
                      <div className="flex flex-col gap-2">
                        <StatusBadge status={item.status} />
                        <select
                          value={item.status}
                          disabled={updatingId === item.id}
                          onChange={(event) =>
                            handleStatusChange(item, event.target.value)
                          }
                          className="relative z-10 h-8 rounded-[2px] border border-forest/15 bg-white px-2 text-xs text-ink focus:border-terracotta focus:outline-none"
                          aria-label={`Update status for ${item.reference}`}
                        >
                          {STATUSES.map((value) => (
                            <option key={value} value={value}>
                              {statusLabel(value)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-muted tabular-nums">
                      {item.imageCount ?? 0}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {formatDate(item.createdAt, "en")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="mt-6 space-y-3 sm:hidden">
            {result.items.map((item) => (
              <li
                key={item.id}
                className="relative border border-forest/10 bg-white p-4 transition-colors hover:bg-alabaster focus-within:bg-alabaster/70"
              >
                <Link
                  href={`/admin/inquiries/${item.id}`}
                  className="absolute inset-0 rounded-[1px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta"
                  aria-label={`Open enquiry ${item.reference} for ${item.firstName} ${item.lastName}`}
                >
                  <span className="sr-only">{item.reference}</span>
                </Link>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-forest underline decoration-forest/25 underline-offset-4">
                    {item.reference}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-3 text-sm text-forest">
                  {typeLabel(item.propertyType)} · {item.postalCode} {item.city}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {item.firstName} {item.lastName} ·{" "}
                  {formatDate(item.createdAt, "en")}
                </p>
                {item.imageCount > 0 && (
                  <p className="mt-1 text-xs text-terracotta-deep">
                    {item.imageCount} photo{item.imageCount === 1 ? "" : "s"}
                  </p>
                )}
                <p className="mt-2 text-xs text-forest/60">Open enquiry →</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between text-sm">
            <p className="text-muted">
              Page {result.pagination.page} of {result.pagination.pages}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={result.pagination.page <= 1}
                className="h-10 border border-forest/20 px-4 text-forest transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
                disabled={result.pagination.page >= result.pagination.pages}
                className="h-10 border border-forest/20 px-4 text-forest transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}