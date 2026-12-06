import { DEFAULT_COUNTRY_BY_LOCALE } from "./constants";
import {
  isPositiveNumber,
  isValidEmail,
  isValidPhone,
  isValidPostalCode,
} from "./utils";

// Steps: 0 Identity · 1 Characteristics · 2 Sale · 3 Photographs · 4 Contact · 5 Review
export const ENQUIRY_STEP_COUNT = 6;

export const MAX_IMAGES = 5;
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
export const MAX_TOTAL_IMAGE_BYTES = 4 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const ACCEPTED_IMAGE_EXTENSIONS = ".jpg,.jpeg,.png,.webp";

/**
 * Best-effort client check before a file is queued. The backend re-checks the
 * real content, so this only exists to give fast, friendly feedback.
 * Returns "type", "size" or null.
 */
export function imageFileError(file) {
  const name = (file.name || "").toLowerCase();
  const byExtension = /\.(jpe?g|png|webp)$/.test(name);
  const byType = ACCEPTED_IMAGE_TYPES.includes(file.type);
  if (!byType && !byExtension) return "type";
  if (file.size > MAX_IMAGE_BYTES) return "size";
  return null;
}

export function getInitialValues(locale) {
  return {
    propertyType: "",
    address: "",
    postalCode: "",
    city: "",
    federalState: "",
    country: DEFAULT_COUNTRY_BY_LOCALE[locale] ?? "Deutschland",
    units: "",
    livingArea: "",
    plotArea: "",
    constructionYear: "",
    occupancy: "",
    condition: "",
    tenantInfo: "",
    timeframe: "",
    price: "",
    message: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    contactMethod: "email",
    privacy: false,
    honeypot: "",
  };
}

/** Validates one step and returns a map of field -> message. */
export function validateStep(step, values, messages) {
  const errors = {};

  if (step === 0) {
    if (!values.propertyType) errors.propertyType = messages.select;
    if (!values.address.trim()) errors.address = messages.required;
    else if (values.address.trim().length < 3)
      errors.address = messages.tooShort;
    else if (values.address.trim().length > 200)
      errors.address = messages.tooLong;
    if (!values.postalCode.trim()) errors.postalCode = messages.required;
    else if (!isValidPostalCode(values.postalCode))
      errors.postalCode = messages.postalCode;
    if (!values.city.trim()) errors.city = messages.required;
    else if (values.city.trim().length < 2) errors.city = messages.tooShort;
    else if (values.city.trim().length > 120) errors.city = messages.tooLong;
    if (!values.country.trim()) errors.country = messages.required;
    else if (values.country.trim().length < 2)
      errors.country = messages.tooShort;
    else if (values.country.trim().length > 120)
      errors.country = messages.tooLong;
  }

  if (step === 1) {
    if (!values.occupancy) errors.occupancy = messages.select;
    if (!values.condition) errors.condition = messages.select;

    if (
      values.units !== "" &&
      (!Number.isInteger(Number(values.units)) || Number(values.units) < 0)
    ) {
      errors.units = messages.wholeNumber;
    } else if (values.units !== "" && Number(values.units) > 2000) {
      errors.units = messages.range;
    }

    for (const [key, maximum] of [
      ["livingArea", 1_000_000],
      ["plotArea", 10_000_000],
    ]) {
      if (values[key] !== "" && !isPositiveNumber(values[key])) {
        errors[key] = messages.nonNegative;
      } else if (values[key] !== "" && Number(values[key]) > maximum) {
        errors[key] = messages.range;
      }
    }

    if (values.constructionYear !== "") {
      const year = Number(values.constructionYear);
      if (!Number.isInteger(year) || year < 1500 || year > 2100) {
        errors.constructionYear = messages.year;
      }
    }
    if ((values.tenantInfo ?? "").trim().length > 1000) {
      errors.tenantInfo = messages.tooLong;
    }
  }

  if (step === 2) {
    if (values.price !== "" && !isPositiveNumber(values.price)) {
      errors.price = messages.nonNegative;
    } else if (values.price !== "" && Number(values.price) > 1_000_000_000_000) {
      errors.price = messages.range;
    }
    if ((values.message ?? "").trim().length > 2000) {
      errors.message = messages.tooLong;
    }
  }

  // Step 3 (photographs) and step 5 (review) have no blocking fields.

  if (step === 4) {
    if (!values.firstName.trim()) errors.firstName = messages.required;
    else if (values.firstName.trim().length > 80)
      errors.firstName = messages.tooLong;
    if (!values.lastName.trim()) errors.lastName = messages.required;
    else if (values.lastName.trim().length > 80)
      errors.lastName = messages.tooLong;
    if (!values.email.trim()) errors.email = messages.required;
    else if (!isValidEmail(values.email)) errors.email = messages.email;
    else if (values.email.trim().length > 200)
      errors.email = messages.tooLong;
    if (!values.phone.trim()) errors.phone = messages.required;
    else if (!isValidPhone(values.phone)) errors.phone = messages.phone;
    else if (values.phone.trim().length > 40)
      errors.phone = messages.tooLong;
    if (!values.privacy) errors.privacy = messages.privacy;
  }

  return errors;
}

export function validateAll(values, messages) {
  return [0, 1, 2, 3, 4, 5].reduce(
    (all, step) => ({ ...all, ...validateStep(step, values, messages) }),
    {},
  );
}

/** Returns the first step that still has errors, or null when valid. */
export function firstInvalidStep(values, messages) {
  const step = [0, 1, 2, 3, 4, 5].find(
    (index) => Object.keys(validateStep(index, values, messages)).length > 0,
  );
  return step ?? null;
}

function optionalNumber(value) {
  return value === "" || value === null || value === undefined
    ? undefined
    : Number(value);
}

export function toPayload(values, locale) {
  return {
    propertyType: values.propertyType,
    address: values.address.trim(),
    postalCode: values.postalCode.trim(),
    city: values.city.trim(),
    federalState: values.federalState?.trim() || undefined,
    country: values.country.trim(),
    units: optionalNumber(values.units),
    livingArea: optionalNumber(values.livingArea),
    plotArea: optionalNumber(values.plotArea),
    constructionYear: optionalNumber(values.constructionYear),
    occupancy: values.occupancy,
    condition: values.condition,
    tenantInfo: values.tenantInfo?.trim() || undefined,
    timeframe: values.timeframe || undefined,
    priceExpectation: optionalNumber(values.price),
    message: values.message.trim() || undefined,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    contactMethod: values.contactMethod || undefined,
    privacyAccepted: values.privacy,
    language: locale,
    honeypot: values.honeypot,
  };
}
