import { describe, expect, it } from "vitest";

import {
  EMPTY_INTEREST,
  INTEREST_FORM_MODE,
  NOTE_MAX_LENGTH,
  PROVINCES_AND_TERRITORIES,
  ROLES,
  hasErrors,
  isLikelyBot,
  validateInterest,
} from "./greenscene";

const withValues = (values: Partial<typeof EMPTY_INTEREST>) => ({ ...EMPTY_INTEREST, ...values });

describe("GreenScene interest form rules", () => {
  it("requires an email address", () => {
    expect(validateInterest(EMPTY_INTEREST).email).toBe("Enter your email address.");
  });

  it("rejects an email address without a domain", () => {
    expect(validateInterest(withValues({ email: "producer@" })).email).toBeDefined();
  });

  it("accepts a valid email with every other field left empty", () => {
    expect(hasErrors(validateInterest(withValues({ email: "producer@example.ca" })))).toBe(false);
  });

  it("keeps the marketing opt-in unchecked by default", () => {
    expect(EMPTY_INTEREST.marketingOptIn).toBe(false);
  });

  it("lists all 13 Canadian provinces and territories", () => {
    expect(PROVINCES_AND_TERRITORIES).toHaveLength(13);
    expect(PROVINCES_AND_TERRITORIES).toEqual(
      expect.arrayContaining(["Nunavut", "Yukon", "Northwest Territories", "Quebec", "Ontario"]),
    );
  });

  it("offers the six roles from the brief", () => {
    expect(ROLES.map((role) => role.label)).toEqual([
      "Producer",
      "Production manager",
      "Sustainability coordinator",
      "Department team member",
      "Supplier or resource provider",
      "Another role",
    ]);
  });

  it("limits the short note to 500 characters", () => {
    expect(NOTE_MAX_LENGTH).toBe(500);
    const tooLong = withValues({ email: "a@example.ca", note: "x".repeat(501) });
    expect(validateInterest(tooLong).note).toBeDefined();
    const atLimit = withValues({ email: "a@example.ca", note: "x".repeat(500) });
    expect(validateInterest(atLimit).note).toBeUndefined();
  });

  it("rejects a province or role that is not on the list", () => {
    const errors = validateInterest(
      withValues({ email: "a@example.ca", province: "Atlantis", role: "director" }),
    );
    expect(errors.province).toBeDefined();
    expect(errors.role).toBeDefined();
  });

  it("flags the hidden honeypot field as automated", () => {
    expect(isLikelyBot(withValues({ website: "spam.example" }))).toBe(true);
    expect(isLikelyBot(EMPTY_INTEREST)).toBe(false);
  });

  it("stays in preview mode until the owner approves a form destination", () => {
    expect(INTEREST_FORM_MODE).toBe("preview");
  });
});
