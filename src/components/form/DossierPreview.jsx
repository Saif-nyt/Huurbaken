"use client";
/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils";
import { MAX_IMAGES } from "@/lib/enquiry";

/**
 * Live Property Dossier.
 *
 * A document-style information sheet that updates as the seller types. It is
 * deliberately built from editorial labels and a technical grid — the opposite
 * of a generic SaaS summary card. When `onEdit` is provided, each section
 * exposes a precise "edit" action that jumps back to the relevant step.
 */
export default function DossierPreview({
  values,
  images = [],
  dict,
  onEdit,
  className,
}) {
  const p = dict.sell.panel;
  const o = dict.options;

  const location =
    [values.postalCode, values.city].filter(Boolean).join(" ") ||
    values.address ||
    "";

  const size =
    values.livingArea !== "" && values.livingArea !== undefined
      ? `${values.livingArea} m²`
      : values.plotArea
        ? `${values.plotArea} m² ${dict.sell.fields.plotArea
            .toLowerCase()
            .replace(/\s*\(.*\)/, "")}`
        : "";

  const owner =
    [values.firstName, values.lastName].filter(Boolean).join(" ") || "";

  const rows = [
    {
      step: 0,
      label: p.location,
      value: location,
      meta: values.address && location ? values.address : "",
    },
    { step: 0, label: p.type, value: o.propertyType[values.propertyType] },
    {
      step: 1,
      label: p.size,
      value: size,
      meta:
        values.units !== "" && values.units !== undefined
          ? `${values.units} ${p.units}`
          : "",
    },
    { step: 1, label: p.occupancy, value: o.occupancy[values.occupancy] },
    { step: 1, label: p.condition, value: o.condition[values.condition] },
    {
      step: 3,
      label: p.photos,
      value:
        images.length > 0
          ? `${images.length} / ${MAX_IMAGES}`
          : "",
    },
    { step: 4, label: p.owner, value: owner },
  ];

  const filled = rows.filter((row) => row.value).length;

  return (
    <div
      className={cn(
        "relative border border-forest/15 bg-white shadow-soft",
        className,
      )}
    >
      {/* Corner ticks */}
      <span aria-hidden className="pointer-events-none absolute -inset-px">
        <span className="absolute -left-1 -top-1 h-2 w-2 border-l border-t border-forest/40" />
        <span className="absolute -right-1 -top-1 h-2 w-2 border-r border-t border-forest/40" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border-b border-l border-forest/40" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border-b border-r border-forest/40" />
      </span>

      <div className="border-b border-forest/15 px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <p className="spec text-forest/55">{p.kicker}</p>
          <span className="spec text-terracotta">{p.live}</span>
        </div>
        <p className="mt-3 font-serif text-xl leading-tight text-forest">
          {p.profile}
        </p>
        <p className="mt-1 text-xs text-muted">{p.subtitle}</p>
      </div>

      <dl className="divide-y divide-forest/10 px-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 py-3"
          >
            <dt className="spec pt-0.5 text-muted">{row.label}</dt>
            <dd className="text-right">
              {row.value ? (
                <span className="text-sm text-forest">{row.value}</span>
              ) : (
                <span className="text-sm italic text-muted/60">
                  {p.awaiting}
                </span>
              )}
              {row.meta && row.value && (
                <span className="mt-0.5 block text-[0.68rem] text-muted">
                  {row.meta}
                </span>
              )}
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(row.step)}
                  className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep transition-colors hover:text-terracotta"
                >
                  {dict.sell.review.edit}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {images.length > 0 && (
        <div className="border-t border-forest/10 px-5 py-3">
          <div className="grid grid-cols-5 gap-1.5">
            {images.map((image) => (
              <div
                key={image.id}
                className="relative aspect-square overflow-hidden border border-forest/10 bg-stone"
              >
                <img
                  src={image.preview}
                  alt={image.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-forest/15 px-5 py-3">
        <span className="spec text-muted">
          {filled} / {rows.length}
        </span>
        <span
          className={cn(
            "spec",
            filled === rows.length ? "text-forest" : "text-terracotta-deep",
          )}
        >
          {filled === rows.length ? p.complete : p.awaiting}
        </span>
      </div>
    </div>
  );
}
