"use client";
/* eslint-disable @next/next/no-img-element */

import PropertyElevation from "@/components/home/PropertyElevation";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { MAX_IMAGES } from "@/lib/enquiry";

/**
 * Live Property Dossier.
 *
 * A document-style information sheet that updates as the seller types. It uses
 * the same labels, rules and technical grid as the rest of the site — the
 * opposite of a generic SaaS summary card. When `onEdit` is provided, each
 * section exposes a precise "edit" action that jumps back to the relevant step.
 */
export default function DossierPreview({
  values,
  images = [],
  dict,
  onEdit,
  locale = "de",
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

  const price =
    values.price !== "" && values.price !== undefined
      ? formatCurrency(values.price, locale)
      : "";

  const type = values.propertyType;
  const typeLabel = o.propertyType[type] || p.awaitingType;

  const rows = [
    {
      step: 0,
      label: p.location,
      value: location,
      meta: values.address && location ? values.address : "",
    },
    { step: 0, label: p.type, value: type ? typeLabel : "" },
    {
      step: 1,
      label: p.size,
      value: size,
      meta:
        values.units !== "" && values.units !== undefined
          ? `${values.units} ${p.units}`
          : "",
    },
    {
      step: 1,
      label: p.constructionYear,
      value: values.constructionYear || "",
    },
    { step: 1, label: p.condition, value: o.condition[values.condition] },
    { step: 1, label: p.occupancy, value: o.occupancy[values.occupancy] },
    {
      step: 2,
      label: p.expectation,
      value: price,
      meta: values.timeframe ? o.timeframe[values.timeframe] : "",
    },
    {
      step: 3,
      label: p.photos,
      value: images.length > 0 ? `${images.length} / ${MAX_IMAGES}` : "",
      optional: true,
    },
    { step: 4, label: p.owner, value: owner },
  ];

  const coreRows = rows.filter((row) => !row.optional);
  const filled = coreRows.filter((row) => row.value).length;
  const progress = Math.round((filled / coreRows.length) * 100);
  const complete = filled === coreRows.length;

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

      <div className="relative overflow-hidden border-b border-forest/15 bg-forest px-5 py-4 text-ivory">
        <span
          aria-hidden
          className="grid-lines pointer-events-none absolute inset-0 opacity-20"
        />
        <div className="relative flex items-start justify-between gap-4">
          <p className="spec text-ivory/60">{p.kicker}</p>
          <span className="flex items-center gap-1.5 spec text-terracotta-light">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            {p.live}
          </span>
        </div>
        <p className="relative mt-3 font-serif text-2xl leading-tight text-ivory">
          {p.profile}
        </p>
        <p className="relative mt-1 text-[0.7rem] text-ivory/60">
          {p.subtitle}
        </p>
      </div>

      <div className="flex items-stretch gap-4 border-b border-forest/10 bg-alabaster/70 px-5 py-3">
        <div className="h-[3.6rem] w-24 shrink-0 text-forest/65">
          {type ? (
            <PropertyElevation type={type} />
          ) : (
            <span className="flex h-full w-full items-center justify-center border border-dashed border-forest/20">
              <span className="spec text-forest/30">—</span>
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="spec text-forest/40">{p.scale}</span>
            <span className="spec text-forest/30">01 / 04</span>
          </div>
          <p className="truncate text-sm text-forest">{typeLabel}</p>
          <span
            aria-hidden="true"
            className="measure-line h-px w-full text-forest/25"
          />
        </div>
      </div>

      <div className="border-b border-forest/10 px-5 py-3.5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="spec text-muted">
            {filled} / {coreRows.length}
          </span>
          <span
            className={cn(
              "spec",
              complete ? "text-forest" : "text-terracotta-deep",
            )}
          >
            {complete ? p.complete : `${progress}%`}
          </span>
        </div>
        <div className="mt-2 h-px w-full bg-forest/10">
          <div
            className="h-px bg-terracotta transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <dl className="divide-y divide-forest/10 px-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 py-3"
          >
            <dt className="spec pt-0.5 text-muted">
              {row.label}
              {row.optional && (
                <span className="ml-1.5 font-normal normal-case tracking-normal text-muted/50">
                  ({dict.common.optional})
                </span>
              )}
            </dt>
            <dd className="text-right">
              {row.value ? (
                <span className="text-sm text-forest">{row.value}</span>
              ) : (
                <span className="text-sm text-muted/55">—</span>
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
                  className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep transition-colors hover:text-forest"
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
                className="relative aspect-square overflow-hidden border border-forest/10 bg-stone-soft"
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
        <span className="spec text-muted">Dossier / {p.profile}</span>
        <span
          className={cn(
            "spec",
            complete ? "text-forest" : "text-terracotta-deep",
          )}
        >
          {complete ? p.complete : p.awaiting}
        </span>
      </div>
    </div>
  );
}
