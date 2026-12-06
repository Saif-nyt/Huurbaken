import Logo from "@/components/layout/Logo";
import PropertyElevation from "@/components/home/PropertyElevation";
import Annotation from "@/components/ui/Annotation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

/**
 * Premium submission confirmation.
 *
 * Rendered only after the API has returned a real reference. This is a receipt
 * for the dossier, not a contract: no offer, no email-sent claim and no invented
 * identifiers. The document assembles quietly on arrival; the motion collapses
 * under prefers-reduced-motion via the global stylesheet.
 */
export default function DossierConfirmation({
  locale,
  dict,
  reference,
  values,
  images = [],
  onReset,
}) {
  const success = dict.sell.success;
  const options = dict.options;
  const typeLabel = options.propertyType[values.propertyType] || "";
  const location =
    [values.postalCode, values.city].filter(Boolean).join(" ") ||
    values.address ||
    "";
  const photoNote = (
    images.length === 1 ? success.imagesNoteOne : success.imagesNote
  ).replace("{count}", String(images.length));

  return (
    <section
      data-header-tone="dark"
      aria-labelledby="confirmation-title"
      className="relative overflow-hidden bg-alabaster py-16 lg:py-24"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-forest/15"
      />

      <Container>
        <div className="flex flex-col justify-between gap-3 border-b border-forest/20 pb-4 sm:flex-row sm:items-center">
          <Logo variant="dark" className="h-8" />
          <span className="spec text-forest/45">{success.document}</span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="confirm-in">
              <p className="eyebrow">{success.received}</p>
              <h1
                id="confirmation-title"
                tabIndex={-1}
                className="display-2 mt-5 max-w-[16ch] text-forest focus:outline-none"
              >
                {success.title}
              </h1>
              <p className="lead mt-5 max-w-xl text-muted">{success.text}</p>
            </div>

            <div
              className="confirm-in mt-8 border border-forest/20 bg-white"
              style={{ animationDelay: "120ms" }}
            >
              <div className="flex flex-col gap-4 border-b border-forest/15 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                  <span className="spec text-muted">
                    {success.referenceLabel}
                  </span>
                  <p className="mt-1.5 text-xl font-semibold tracking-[0.06em] text-forest">
                    {reference}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 self-start border border-forest/20 px-3 py-1.5 spec text-forest sm:self-auto">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-terracotta"
                  />
                  {success.status}
                </span>
              </div>

              <dl className="grid grid-cols-2 divide-x divide-forest/10 sm:grid-cols-4">
                <div className="px-5 py-4 sm:px-6">
                  <dt className="spec text-muted">{dict.sell.panel.type}</dt>
                  <dd className="mt-1.5 text-sm text-forest">
                    {typeLabel || "—"}
                  </dd>
                </div>
                <div className="px-5 py-4 sm:px-6">
                  <dt className="spec text-muted">{dict.sell.panel.location}</dt>
                  <dd className="mt-1.5 text-sm text-forest">
                    {location || "—"}
                  </dd>
                </div>
                <div className="border-t border-forest/10 px-5 py-4 sm:border-t-0 sm:px-6">
                  <dt className="spec text-muted">{dict.sell.panel.photos}</dt>
                  <dd className="mt-1.5 text-sm text-forest">
                    {images.length > 0 ? images.length : "—"}
                  </dd>
                </div>
                <div className="border-t border-forest/10 px-5 py-4 sm:border-t-0 sm:px-6">
                  <dt className="spec text-muted">{dict.sell.panel.size}</dt>
                  <dd className="mt-1.5 text-sm text-forest">
                    {values.livingArea ? `${values.livingArea} m²` : "—"}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted">
              {success.referenceNote}
              {images.length > 0 ? ` ${photoNote}` : ""}
            </p>

            <div
              className="confirm-in mt-10 border-t border-forest/20 pt-6"
              style={{ animationDelay: "200ms" }}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl text-forest">
                  {success.nextTitle}
                </h2>
                <Annotation label={dict.annotations.acquisition} />
              </div>
              <ol className="mt-4">
                {success.nextSteps.map((step, index) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2rem_1fr] gap-3 border-t border-forest/15 py-3.5 text-sm leading-relaxed text-muted"
                  >
                    <span className="font-serif text-base leading-none text-terracotta-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div
              className="confirm-in mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "280ms" }}
            >
              <Button href={`/${locale}`} variant="primary">
                {success.toHome}
                <span aria-hidden="true">→</span>
              </Button>
              <Button type="button" variant="outline" onClick={onReset}>
                {success.newRequest}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <aside
              className="confirm-in relative overflow-hidden border border-forest/20 bg-forest p-5 text-ivory lg:sticky lg:top-28 lg:p-6"
              style={{ animationDelay: "160ms" }}
            >
              <span
                aria-hidden="true"
                className="grid-lines pointer-events-none absolute inset-0 opacity-20"
              />
              <div className="relative flex items-start justify-between gap-4 border-b border-ivory/15 pb-3">
                <span className="spec text-ivory/55">
                  {success.received}
                </span>
                <span className="spec text-terracotta">Huurbaken</span>
              </div>

              <div className="relative mt-5 h-56 text-ivory/65 sm:h-64">
                <PropertyElevation
                  type={values.propertyType}
                  className="text-ivory/65"
                />
              </div>

              <div className="relative mt-4 border-t border-ivory/15 pt-3">
                <p className="font-serif text-2xl leading-tight text-ivory">
                  {typeLabel || dict.sell.panel.awaitingType}
                </p>
                <p className="mt-1 text-sm text-ivory/55">
                  {location || dict.sell.panel.awaitingType}
                </p>
              </div>

              <dl className="relative mt-5 border-t border-ivory/15">
                <div className="flex items-center justify-between gap-4 border-b border-ivory/10 py-2.5">
                  <dt className="spec text-ivory/40">
                    {success.referenceLabel}
                  </dt>
                  <dd className="text-right text-xs tracking-[0.05em] text-ivory/75">
                    {reference}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-ivory/10 py-2.5">
                  <dt className="spec text-ivory/40">
                    {success.statusLabel}
                  </dt>
                  <dd className="spec text-terracotta">{success.status}</dd>
                </div>
              </dl>

              <p className="relative mt-4 text-[0.65rem] leading-relaxed text-ivory/40">
                {success.document} · {success.referenceNote}
              </p>
            </aside>

          </div>
        </div>
      </Container>
    </section>
  );
}
