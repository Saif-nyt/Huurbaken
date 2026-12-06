"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import StatusBadge from "@/components/admin/StatusBadge";
import en from "@/i18n/dictionaries/en";
import { PROPERTY_TYPES, STATUSES } from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatDate } from "@/lib/utils";

const selectClass =
  "h-11 rounded-[2px] border border-forest/20 bg-white px-3 text-sm text-ink focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest/25";

export default function InquiriesPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [status, setStatus] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ status: "loading" });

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
  }, [debouncedQuery, status, propertyType, sort, page]);

  const typeLabel = (value) => en.options.propertyType[value] ?? value;

  return (
    <div>
      <h1 className="text-3xl text-forest">Enquiries</h1>
      <p className="mt-2 text-sm text-muted">
        Search, filter and open submitted property enquiries.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, email, city, reference…"
          aria-label="Search enquiries"
          className={`${selectClass} sm:col-span-2 lg:col-span-2`}
        />
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
          className={selectClass}
        >
          <option value="">All statuses</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>
              {en.options.status[value]}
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
          className={selectClass}
        >
          <option value="">All property types</option>
          {PROPERTY_TYPES.map((value) => (
            <option key={value} value={value}>
              {en.options.propertyType[value]}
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
          className={selectClass}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {result.status === "loading" && (
        <div className="mt-6 space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-14 animate-pulse border border-forest/10 bg-white"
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
        <div className="mt-6 border border-dashed border-forest/20 bg-white p-12 text-center text-sm text-muted">
          No enquiries match the current filters.
        </div>
      )}

      {result.status === "ready" && result.items.length > 0 && (
        <>
          {/* Desktop table */}
          <div className="mt-6 hidden overflow-hidden border border-forest/10 bg-white sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-ivory-dim/60 text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Reference</th>
                  <th className="px-4 py-3 font-semibold">Property</th>
                  <th className="px-4 py-3 font-semibold">City</th>
                  <th className="px-4 py-3 font-semibold">Owner</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {result.items.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-forest/10 transition-colors hover:bg-ivory/60"
                  >
                    <td className="px-4 py-3 font-mono text-xs">
                      <Link
                        href={`/admin/inquiries/${item.id}`}
                        className="text-forest hover:text-gold-deep"
                      >
                        {item.reference}
                      </Link>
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
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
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
              <li key={item.id} className="border border-forest/10 bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <Link
                    href={`/admin/inquiries/${item.id}`}
                    className="font-mono text-xs text-forest"
                  >
                    {item.reference}
                  </Link>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-3 text-sm text-forest">
                  {typeLabel(item.propertyType)} · {item.postalCode} {item.city}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {item.firstName} {item.lastName} ·{" "}
                  {formatDate(item.createdAt, "en")}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between text-sm">
            <p className="text-muted">
              {result.pagination.total} enquir
              {result.pagination.total === 1 ? "y" : "ies"} · page{" "}
              {result.pagination.page} of {result.pagination.pages}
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
                onClick={() =>
                  setPage((current) => current + 1)
                }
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