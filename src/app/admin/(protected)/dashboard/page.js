"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import StatCard from "@/components/admin/StatCard";
import StatusBadge from "@/components/admin/StatusBadge";
import { KPI_STATUSES } from "@/lib/constants";
import { admin } from "@/lib/services";
import { formatDate } from "@/lib/utils";

const kpiLabels = {
  new: "New enquiries",
  under_review: "Under review",
  contacted: "Contacted",
  offer_prepared: "Offers prepared",
  purchased: "Purchased",
};

export default function DashboardPage() {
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
          <h1 className="text-3xl text-forest">Overview</h1>
          <p className="mt-2 text-sm text-muted">
            Live figures from the acquisition database.
          </p>
        </div>
        <Link
          href="/admin/inquiries"
          className="text-sm font-medium text-forest transition-colors hover:text-gold-deep"
        >
          View all enquiries →
        </Link>
      </div>

      {result.status === "loading" && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse border border-forest/10 bg-white"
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
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard label="Total enquiries" value={result.data.total} accent />
            {KPI_STATUSES.map((status) => (
              <StatCard
                key={status}
                label={kpiLabels[status]}
                value={result.data.byStatus[status] ?? 0}
              />
            ))}
          </div>

          <section className="mt-10">
            <h2 className="text-lg text-forest">Recently submitted</h2>

            {result.data.total === 0 ? (
              <div className="mt-4 border border-dashed border-forest/20 bg-white p-10 text-center">
                <p className="text-sm text-muted">
                  No enquiries yet. New property submissions from the website
                  will appear here as soon as they arrive.
                </p>
              </div>
            ) : (
              <div className="mt-4 overflow-hidden border border-forest/10 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-ivory-dim/60 text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Reference</th>
                      <th className="px-4 py-3 font-semibold">Owner</th>
                      <th className="hidden px-4 py-3 font-semibold sm:table-cell">
                        City
                      </th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="hidden px-4 py-3 font-semibold md:table-cell">
                        Submitted
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.data.recent.map((item) => (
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
                          {item.firstName} {item.lastName}
                        </td>
                        <td className="hidden px-4 py-3 text-muted sm:table-cell">
                          {item.city}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="hidden px-4 py-3 text-muted md:table-cell">
                          {formatDate(item.createdAt, "en")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}