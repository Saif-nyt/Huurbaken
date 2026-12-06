import Link from "next/link";
import { DOSSIER_PROPERTY_CARDS, FEDERAL_STATES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import EnquiryReview from "./EnquiryReview";
import { Field, Input, Select, Textarea } from "./Field";
import ImageUpload from "./ImageUpload";

function Options({ group, dict, placeholder, exclude = [] }) {
  return (
    <>
      <option value="">{placeholder}</option>
      {Object.entries(dict.options[group])
        .filter(([value]) => !exclude.includes(value))
        .map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
    </>
  );
}

function TypeCards({ values, errors, onChange, dict }) {
  const cardValues = DOSSIER_PROPERTY_CARDS.map((card) => card.value);

  return (
    <fieldset className="sm:col-span-2">
      <legend className="text-[0.82rem] font-semibold text-forest">
        {dict.sell.fields.propertyType}
        <span aria-hidden className="ml-1 text-terracotta-deep">
          *
        </span>
      </legend>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {DOSSIER_PROPERTY_CARDS.map((card, index) => {
          const selected = values.propertyType === card.value;
          return (
            <label
              key={card.value}
              className={cn(
                "group relative flex cursor-pointer items-start gap-4 border p-4 transition-colors duration-300",
                selected
                  ? "border-terracotta bg-terracotta/[0.045]"
                  : "border-forest/15 bg-white hover:border-forest/35",
              )}
            >
              <input
                type="radio"
                name="propertyType"
                value={card.value}
                checked={selected}
                onChange={() => onChange("propertyType", card.value)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                  selected ? "border-terracotta" : "border-forest/30",
                )}
              >
                {selected && (
                  <span className="h-2 w-2 rounded-full bg-terracotta" />
                )}
              </span>
              <span>
                <span className="flex items-baseline gap-2">
                  <span className="spec text-muted/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold text-forest">
                    {dict.options.propertyType[card.value]}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">
                  {dict.sell.typeHelp[card.value]}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      {errors.propertyType && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-700">
          {errors.propertyType}
        </p>
      )}

      <div className="mt-4">
        <Field
          id="propertyTypeOther"
          label={dict.sell.typeOther}
          hint={dict.sell.hintUnknown}
        >
          <Select
            id="propertyTypeOther"
            name="propertyTypeOther"
            value={cardValues.includes(values.propertyType) ? "" : values.propertyType}
            onChange={(event) => onChange("propertyType", event.target.value)}
          >
            <Options
              group="propertyType"
              dict={dict}
              placeholder={dict.sell.placeholders.propertyType}
              exclude={cardValues}
            />
          </Select>
        </Field>
      </div>
    </fieldset>
  );
}

export default function EnquiryStepFields({
  step,
  values,
  errors,
  onChange,
  dict,
  locale,
  images,
  imageError,
  onAddImages,
  onRemoveImage,
  onEditStep,
}) {
  const labels = dict.sell.fields;
  const placeholders = dict.sell.placeholders;

  const handle = (key) => (event) => {
    const { type, checked, value } = event.target;
    onChange(key, type === "checkbox" ? checked : value);
  };

  if (step === 0) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <TypeCards
          values={values}
          errors={errors}
          onChange={onChange}
          dict={dict}
        />

        <Field
          id="address"
          label={labels.address}
          required
          error={errors.address}
          className="sm:col-span-2"
        >
          <Input
            id="address"
            name="address"
            autoComplete="street-address"
            minLength={3}
            maxLength={200}
            placeholder={placeholders.address}
            value={values.address}
            onChange={handle("address")}
            error={errors.address}
          />
        </Field>

        <Field
          id="postalCode"
          label={labels.postalCode}
          required
          error={errors.postalCode}
        >
          <Input
            id="postalCode"
            name="postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            placeholder={placeholders.postalCode}
            value={values.postalCode}
            onChange={handle("postalCode")}
            error={errors.postalCode}
          />
        </Field>

        <Field id="city" label={labels.city} required error={errors.city}>
          <Input
            id="city"
            name="city"
            autoComplete="address-level2"
            minLength={2}
            maxLength={120}
            placeholder={placeholders.city}
            value={values.city}
            onChange={handle("city")}
            error={errors.city}
          />
        </Field>

        <Field id="federalState" label={labels.federalState}>
          <Select
            id="federalState"
            name="federalState"
            autoComplete="address-level1"
            value={values.federalState}
            onChange={handle("federalState")}
          >
            <option value="">{placeholders.federalState}</option>
            {FEDERAL_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </Select>
        </Field>

        <Field id="country" label={labels.country} required error={errors.country}>
          <Input
            id="country"
            name="country"
            autoComplete="country-name"
            minLength={2}
            maxLength={120}
            value={values.country}
            onChange={handle("country")}
            error={errors.country}
          />
        </Field>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="units" label={labels.units} error={errors.units}>
          <Input
            id="units"
            name="units"
            type="number"
            min="0"
            max="2000"
            step="1"
            inputMode="numeric"
            placeholder={placeholders.units}
            value={values.units}
            onChange={handle("units")}
            error={errors.units}
          />
        </Field>

        <Field id="livingArea" label={labels.livingArea} error={errors.livingArea}>
          <Input
            id="livingArea"
            name="livingArea"
            type="number"
            min="0"
            max="1000000"
            step="any"
            inputMode="numeric"
            placeholder={placeholders.livingArea}
            value={values.livingArea}
            onChange={handle("livingArea")}
            error={errors.livingArea}
          />
        </Field>

        <Field id="plotArea" label={labels.plotArea} error={errors.plotArea}>
          <Input
            id="plotArea"
            name="plotArea"
            type="number"
            min="0"
            max="10000000"
            step="any"
            inputMode="numeric"
            placeholder={placeholders.plotArea}
            value={values.plotArea}
            onChange={handle("plotArea")}
            error={errors.plotArea}
          />
        </Field>

        <Field
          id="constructionYear"
          label={labels.constructionYear}
          error={errors.constructionYear}
          hint={dict.sell.hintUnknown}
        >
          <Input
            id="constructionYear"
            name="constructionYear"
            type="number"
            min="1500"
            max="2100"
            inputMode="numeric"
            placeholder={placeholders.constructionYear}
            value={values.constructionYear}
            onChange={handle("constructionYear")}
            error={errors.constructionYear}
          />
        </Field>

        <Field
          id="occupancy"
          label={labels.occupancy}
          required
          error={errors.occupancy}
          hint={dict.sell.hintOccupancy}
        >
          <Select
            id="occupancy"
            name="occupancy"
            value={values.occupancy}
            onChange={handle("occupancy")}
            error={errors.occupancy}
          >
            <Options
              group="occupancy"
              dict={dict}
              placeholder={placeholders.occupancy}
            />
          </Select>
        </Field>

        <Field
          id="condition"
          label={labels.condition}
          required
          error={errors.condition}
        >
          <Select
            id="condition"
            name="condition"
            value={values.condition}
            onChange={handle("condition")}
            error={errors.condition}
          >
            <Options
              group="condition"
              dict={dict}
              placeholder={placeholders.condition}
            />
          </Select>
        </Field>

        <Field
          id="tenantInfo"
          label={labels.tenantInfo}
          error={errors.tenantInfo}
          className="sm:col-span-2"
        >
          <Textarea
            id="tenantInfo"
            name="tenantInfo"
            placeholder={placeholders.tenantInfo}
            maxLength={1000}
            value={values.tenantInfo}
            onChange={handle("tenantInfo")}
            error={errors.tenantInfo}
          />
        </Field>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="price" label={labels.price} error={errors.price}>
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            max="1000000000000"
            step="any"
            inputMode="numeric"
            placeholder={placeholders.price}
            value={values.price}
            onChange={handle("price")}
            error={errors.price}
          />
        </Field>

        <Field id="timeframe" label={labels.timeframe} error={errors.timeframe}>
          <Select
            id="timeframe"
            name="timeframe"
            value={values.timeframe}
            onChange={handle("timeframe")}
            error={errors.timeframe}
          >
            <Options
              group="timeframe"
              dict={dict}
              placeholder={placeholders.timeframe}
            />
          </Select>
        </Field>

        <Field
          id="message"
          label={labels.message}
          error={errors.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="message"
            name="message"
            placeholder={placeholders.message}
            maxLength={2000}
            value={values.message}
            onChange={handle("message")}
            error={errors.message}
          />
        </Field>
      </div>
    );
  }

  if (step === 3) {
    return (
      <ImageUpload
        images={images}
        onAdd={onAddImages}
        onRemove={onRemoveImage}
        error={imageError}
        dict={dict}
      />
    );
  }

  if (step === 4) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="firstName"
          label={labels.firstName}
          required
          error={errors.firstName}
        >
          <Input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            maxLength={80}
            placeholder={placeholders.firstName}
            value={values.firstName}
            onChange={handle("firstName")}
            error={errors.firstName}
          />
        </Field>

        <Field
          id="lastName"
          label={labels.lastName}
          required
          error={errors.lastName}
        >
          <Input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            maxLength={80}
            placeholder={placeholders.lastName}
            value={values.lastName}
            onChange={handle("lastName")}
            error={errors.lastName}
          />
        </Field>

        <Field id="email" label={labels.email} required error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            placeholder={placeholders.email}
            value={values.email}
            onChange={handle("email")}
            error={errors.email}
          />
        </Field>

        <Field id="phone" label={labels.phone} required error={errors.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder={placeholders.phone}
            value={values.phone}
            onChange={handle("phone")}
            error={errors.phone}
          />
        </Field>

        <Field
          id="contactMethod"
          label={labels.contactMethod}
          error={errors.contactMethod}
          className="sm:col-span-2"
        >
          <Select
            id="contactMethod"
            name="contactMethod"
            value={values.contactMethod}
            onChange={handle("contactMethod")}
            error={errors.contactMethod}
          >
            <Options
              group="contactMethod"
              dict={dict}
              placeholder={placeholders.contactMethod}
            />
          </Select>
        </Field>

        <div className="sm:col-span-2">
          <label
            htmlFor="privacy"
            className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted"
          >
            <input
              id="privacy"
              name="privacy"
              type="checkbox"
              checked={values.privacy}
              onChange={handle("privacy")}
              aria-invalid={errors.privacy ? "true" : undefined}
              aria-describedby={errors.privacy ? "privacy-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
            />
            <span>
              {dict.sell.privacyBefore}
              <Link
                href={`/${locale}/privacy`}
                className="text-forest underline underline-offset-2 hover:text-terracotta-deep"
              >
                {dict.sell.privacyLink}
              </Link>
              {dict.sell.privacyAfter}
            </span>
          </label>
          {errors.privacy && (
            <p
              id="privacy-error"
              role="alert"
              className="mt-2 text-xs font-medium text-red-700"
            >
              {errors.privacy}
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people, tempting for bots. */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={handle("honeypot")}
          />
        </div>
      </div>
    );
  }

  return (
    <EnquiryReview
      values={values}
      images={images}
      dict={dict}
      onEdit={onEditStep}
    />
  );
}
