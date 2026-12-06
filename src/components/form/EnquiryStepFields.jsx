import Link from "next/link";
import { Field, Input, Select, Textarea } from "./Field";
import ImageUpload from "./ImageUpload";

function Options({ group, dict, placeholder }) {
  return (
    <>
      <option value="">{placeholder}</option>
      {Object.entries(dict.options[group]).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </>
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
        <Field
          id="propertyType"
          label={labels.propertyType}
          required
          error={errors.propertyType}
        >
          <Select
            id="propertyType"
            name="propertyType"
            value={values.propertyType}
            onChange={handle("propertyType")}
            error={errors.propertyType}
          >
            <Options
              group="propertyType"
              dict={dict}
              placeholder={placeholders.propertyType}
            />
          </Select>
        </Field>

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
            placeholder={placeholders.city}
            value={values.city}
            onChange={handle("city")}
            error={errors.city}
          />
        </Field>

        <Field id="country" label={labels.country} required error={errors.country}>
          <Input
            id="country"
            name="country"
            autoComplete="country-name"
            value={values.country}
            onChange={handle("country")}
            error={errors.country}
          />
        </Field>

        <Field
          id="units"
          label={labels.units}
          error={errors.units}
          hint={dict.sell.hintUnknown}
        >
          <Input
            id="units"
            name="units"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            placeholder={placeholders.units}
            value={values.units}
            onChange={handle("units")}
            error={errors.units}
          />
        </Field>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="livingArea" label={labels.livingArea} error={errors.livingArea}>
          <Input
            id="livingArea"
            name="livingArea"
            type="number"
            min="0"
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

        <Field id="price" label={labels.price} error={errors.price} className="sm:col-span-2">
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder={placeholders.price}
            value={values.price}
            onChange={handle("price")}
            error={errors.price}
          />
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
            value={values.message}
            onChange={handle("message")}
            error={errors.message}
          />
        </Field>
      </div>
    );
  }

  if (step === 2) {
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
              className="text-forest underline underline-offset-2 hover:text-gold-deep"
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