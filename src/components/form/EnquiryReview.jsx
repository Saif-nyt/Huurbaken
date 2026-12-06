/* eslint-disable @next/next/no-img-element */

import { MAX_IMAGES } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

function Row({ label, value, full, empty }) {
  return (
    <div
      className={cn(
        "border-t border-forest/10 py-2.5",
        full && "sm:col-span-2",
      )}
    >
      <dt className="spec text-muted">{label}</dt>
      <dd
        className={cn(
          "mt-0.5 text-sm leading-relaxed",
          value ? "text-forest" : "italic text-muted/60",
        )}
      >
        {value || empty}
      </dd>
    </div>
  );
}

function ReviewSection({ title, step, edit, onEdit, children }) {
  return (
    <section className="border-t border-forest/20 pt-4">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg text-forest">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit?.(step)}
          className="spec text-terracotta-deep transition-colors hover:text-terracotta"
        >
          {edit}
        </button>
      </div>
      <dl className="mt-2 grid gap-x-8 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

/**
 * Final review step. It repeats the dossier as a document, with a precise edit
 * action per section so the seller never loses their place or their input.
 */
export default function EnquiryReview({ values, images, dict, onEdit }) {
  const t = dict.sell;
  const labels = t.fields;
  const options = dict.options;
  const empty = t.review.empty;

  const typeLabel =
    options.propertyType[values.propertyType] ?? values.propertyType;

  const location = [values.postalCode, values.city]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-7">
      <div>
        <p className="label text-terracotta-deep">{t.review.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t.review.text}
        </p>
      </div>

      <ReviewSection
        title={t.steps[0].title}
        step={0}
        edit={t.review.edit}
        onEdit={onEdit}
      >
        <Row label={labels.propertyType} value={typeLabel} empty={empty} />
        <Row label={labels.address} value={values.address} empty={empty} />
        <Row
          label={`${labels.postalCode} / ${labels.city}`}
          value={location}
          empty={empty}
        />
        <Row
          label={labels.federalState}
          value={values.federalState}
          empty={empty}
        />
        <Row label={labels.country} value={values.country} empty={empty} />
      </ReviewSection>

      <ReviewSection
        title={t.steps[1].title}
        step={1}
        edit={t.review.edit}
        onEdit={onEdit}
      >
        <Row label={labels.units} value={values.units} empty={empty} />
        <Row
          label={labels.livingArea}
          value={values.livingArea ? `${values.livingArea} m²` : ""}
          empty={empty}
        />
        <Row
          label={labels.plotArea}
          value={values.plotArea ? `${values.plotArea} m²` : ""}
          empty={empty}
        />
        <Row
          label={labels.constructionYear}
          value={values.constructionYear}
          empty={empty}
        />
        <Row
          label={labels.occupancy}
          value={options.occupancy[values.occupancy]}
          empty={empty}
        />
        <Row
          label={labels.condition}
          value={options.condition[values.condition]}
          empty={empty}
        />
        <Row
          label={labels.tenantInfo}
          value={values.tenantInfo}
          empty={empty}
          full
        />
      </ReviewSection>

      <ReviewSection
        title={t.steps[2].title}
        step={2}
        edit={t.review.edit}
        onEdit={onEdit}
      >
        <Row
          label={labels.price}
          value={
            values.price !== ""
              ? new Intl.NumberFormat("de-DE", {
                  style: "currency",
                  currency: "EUR",
                  maximumFractionDigits: 0,
                }).format(Number(values.price))
              : ""
          }
          empty={empty}
        />
        <Row
          label={labels.timeframe}
          value={options.timeframe[values.timeframe]}
          empty={empty}
        />
        <Row label={labels.message} value={values.message} empty={empty} full />
      </ReviewSection>

      <ReviewSection
        title={t.steps[3].title}
        step={3}
        edit={t.review.edit}
        onEdit={onEdit}
      >
        <div className="border-t border-forest/10 py-2.5 sm:col-span-2">
          <dt className="spec text-muted">{t.upload.label}</dt>
          <dd className="mt-1 text-sm text-forest">
            {images.length > 0
              ? `${images.length} / ${MAX_IMAGES}`
              : t.review.photosNone}
          </dd>
          {images.length > 0 && (
            <div className="mt-3 grid grid-cols-5 gap-1.5">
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
          )}
        </div>
      </ReviewSection>

      <ReviewSection
        title={t.steps[4].title}
        step={4}
        edit={t.review.edit}
        onEdit={onEdit}
      >
        <Row label={labels.firstName} value={values.firstName} empty={empty} />
        <Row label={labels.lastName} value={values.lastName} empty={empty} />
        <Row label={labels.email} value={values.email} empty={empty} />
        <Row label={labels.phone} value={values.phone} empty={empty} />
        <Row
          label={labels.contactMethod}
          value={options.contactMethod[values.contactMethod]}
          empty={empty}
        />
        <Row
          label={labels.privacy}
          value={values.privacy ? t.review.accepted : ""}
          empty={empty}
          full
        />
      </ReviewSection>

      <p className="border-l-2 border-terracotta/60 bg-stone/60 px-4 py-3 text-xs leading-relaxed text-muted">
        {t.review.disclaimer}
      </p>
    </div>
  );
}
