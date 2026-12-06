"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import StatCard from "@/components/admin/StatCard";
import StatusBadge from "@/components/admin/StatusBadge";
import { KPI_STATUSES, statusLabel } from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatDate } from "@/lib/utils";

export default function DashboardView() {
  const [result, setResult] = useState({ status: "loading" });

  function retry() {
    setResult({ status: "loading" });
    admin
      .stats()
      .then((response) => setResult({ status: "ready", data: response.data }))
      .catch((error) => setResult({ status: "error", error: error.message }));
  }

  useEffect(() => {
    let active = true;
    admin
      .stats()
      .then((response) => {
        if (active) setResult({ status: "ready", data: response.data });
      })
      .catch((error) => {
        if (active) setResult({ status: "error", error: error.message });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.63rem] font-semibold uppercase tracking-[0.2em] text-muted">
            Acquisition console
          </p>
          <h1 className="display-2 mt-2 text-forest">Overview</h1>
          <p className="mt-2 text-sm text-muted">
            Live figures from the acquisition database.
          </p>
        </div>
        <Link
          href="/admin/inquiries"
          className="inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-terracotta-deep"
        >
          View all enquiries
          <span aria-hidden>→</span>
        </Link>
      </div>

      {result.status === "loading" && (
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-[6.5rem] animate-pulse border border-forest/10 bg-white"
            />
          ))}
        </div>
      )}

      {result.status === "error" && (
        <div className="mt-8 border border-red-200 bg-red-50 p-6">
          <p className="text-sm text-red-800">
            Could not load dashboard figures. {result.error}
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-3 text-sm font-medium text-red-900 underline"
          >
            Try again
          </button>
        </div>
      )}

      {result.status === "ready" && (
        <>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <Link href="/admin/inquiries" className="block">
              <StatCard label="Total enquiries" value={result.data.total} accent />
            </Link>
            {KPI_STATUSES.map((status) => (
              <Link
                key={status}
                href={`/admin/inquiries?status=${status}`}
                className="block"
              >
                <StatCard
                  label={statusLabel(status)}
                  value={result.data.byStatus[status] ?? 0}
                />
              </Link>
            ))}
          </div>

          <section className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-forest">Recently submitted</h2>
              <span className="text-xs text-muted">
                Latest {Math.min(result.data.recent.length, 6)}
              </span>
            </div>

            {result.data.total === 0 ? (
              <div className="mt-4 border border-dashed border-forest/20 bg-white p-12 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone text-forest">
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                  >
                    <path
                      d="M4 6h16M4 12h16M4 18h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <p className="mt-4 text-sm text-muted">
                  No enquiries yet. New property submissions from the website
                  will appear here as soon as they arrive.
                </p>
              </div>
            ) : (
              <div className="mt-4 overflow-hidden border border-forest/10 bg-white">
                <table className="hidden w-full text-left text-sm sm:table">
                  <thead className="bg-stone/60 text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Reference</th>
                      <th className="px-4 py-3 font-semibold">Owner</th>
                      <th className="hidden px-4 py-3 font-semibold md:table-cell">
                        City
                      </th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="hidden px-4 py-3 font-semibold lg:table-cell">
                        Submitted
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.data.recent.map((item) => (
                      <tr
                        key={item.id}
                        className="group relative cursor-pointer border-t border-forest/10 transition-colors hover:bg-alabaster focus-within:bg-alabaster/70"
                      >
                        <td className="px-4 py-3 font-mono text-xs">
                          <Link
                            href={`/admin/inquiries/${item.id}`}
                            className="absolute inset-0 z-0 rounded-[1px] text-forest underline decoration-forest/25 underline-offset-4 hover:text-terracotta-deep hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta"
                            aria-label={`Open enquiry ${item.reference} for ${item.firstName} ${item.lastName}`}
                          >
                            <span className="sr-only">Open details: </span>
                          </Link>
                          <span
                            aria-hidden="true"
                            className="underline decoration-forest/25 underline-offset-4"
                          >
                            {item.reference}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-forest">
                          {item.firstName} {item.lastName}
                        </td>
                        <td className="hidden px-4 py-3 text-muted md:table-cell">
                          {item.city}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="hidden px-4 py-3 text-muted lg:table-cell">
                          {formatDate(item.createdAt, "en")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <ul className="divide-y divide-forest/10 sm:hidden">
                  {result.data.recent.map((item) => (
                    <li
                      key={item.id}
                      className="relative cursor-pointer p-4 transition-colors hover:bg-alabaster focus-within:bg-alabaster/70"
                    >
                      <Link
                        href={`/admin/inquiries/${item.id}`}
                        className="absolute inset-0 rounded-[1px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta"
                        aria-label={`Open enquiry ${item.reference} for ${item.firstName} ${item.lastName}`}
                      >
                        <span className="sr-only">Open details: {item.reference}</span>
                      </Link>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-forest underline decoration-forest/25 underline-offset-4"
                        >
                          {item.reference}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <p className="mt-2 text-sm text-forest">
                        {item.firstName} {item.lastName}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {item.city} · {formatDate(item.createdAt, "en")}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}