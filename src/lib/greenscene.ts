/**
 * GreenScene is a working product name pending trademark review.
 * Keep every name, status and form setting here so the brand can change in one place.
 * Renaming the route also means renaming src/routes/products.greenscene.tsx.
 */
export const GREENSCENE = {
  name: "GreenScene",
  path: "/products/greenscene",
  status: "In development",
  pilotLocation: "London, Ontario",
} as const;

/**
 * "preview" = the interest form validates input but sends and stores nothing.
 * Switch to "live" only after the owner approves a form destination, a privacy
 * notice and the operating company's legal details.
 */
export type InterestFormMode = "preview" | "live";
export const INTEREST_FORM_MODE: InterestFormMode = "preview";

/** Version of the consent wording shown beside the form (recorded with each live submission). */
export const CONSENT_WORDING_VERSION = "2026-11-18";

export const ROLES = [
  { value: "producer", label: "Producer" },
  { value: "production-manager", label: "Production manager" },
  { value: "sustainability-coordinator", label: "Sustainability coordinator" },
  { value: "department-team-member", label: "Department team member" },
  { value: "supplier-resource-provider", label: "Supplier or resource provider" },
  { value: "other", label: "Another role" },
] as const;

export const PROVINCES_AND_TERRITORIES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
] as const;

export const EMAIL_MAX_LENGTH = 254;
export const NAME_MAX_LENGTH = 100;
export const NOTE_MAX_LENGTH = 500;

export type InterestValues = {
  email: string;
  name: string;
  role: string;
  province: string;
  note: string;
  marketingOptIn: boolean;
  /** Hidden honeypot field; people never see or fill it. */
  website: string;
};

export type InterestField = "email" | "name" | "role" | "province" | "note";
export type InterestErrors = Partial<Record<InterestField, string>>;

export const EMPTY_INTEREST: InterestValues = {
  email: "",
  name: "",
  role: "",
  province: "",
  note: "",
  marketingOptIn: false,
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInterest(values: InterestValues): InterestErrors {
  const errors: InterestErrors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (values.name.trim().length > NAME_MAX_LENGTH) {
    errors.name = `Keep your name under ${NAME_MAX_LENGTH} characters.`;
  }

  if (values.role && !ROLES.some((role) => role.value === values.role)) {
    errors.role = "Choose a role from the list.";
  }

  if (
    values.province &&
    !PROVINCES_AND_TERRITORIES.some((province) => province === values.province)
  ) {
    errors.province = "Choose a province or territory from the list.";
  }

  if (values.note.length > NOTE_MAX_LENGTH) {
    errors.note = `Keep your note under ${NOTE_MAX_LENGTH} characters.`;
  }

  return errors;
}

export function hasErrors(errors: InterestErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** True when the hidden honeypot was filled in, which only automated scripts do. */
export function isLikelyBot(values: InterestValues): boolean {
  return values.website.trim() !== "";
}
