/**
 * Shared validation for the support request form.
 * Used by the client (instant feedback) and the API route (authoritative check).
 */

export const PRINTER_TYPES = [
  "Home Printer",
  "Office Printer",
  "Wireless Printer",
  "Multifunction Printer",
  "Network Printer",
  "Other",
] as const;

export const ISSUE_TYPES = [
  "Printer Offline",
  "Printer Not Printing",
  "Wi-Fi Connectivity",
  "Driver Installation",
  "Printer Setup",
  "Scanner Issues",
  "Print Quality",
  "Other",
] as const;

export type PrinterType = (typeof PRINTER_TYPES)[number];
export type IssueType = (typeof ISSUE_TYPES)[number];

export type SupportRequestInput = {
  full_name: string;
  email: string;
  phone: string;
  printer_type: string;
  printer_model: string;
  issue_type: string;
  issue_description: string;
};

export type FieldErrors = Partial<Record<keyof SupportRequestInput, string>>;

export const LIMITS = {
  full_name: { min: 2, max: 80 },
  email: { max: 254 },
  phone: { minDigits: 7, maxDigits: 15, max: 25 },
  printer_model: { max: 60 },
  issue_description: { min: 10, max: 2000 },
} as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u;
const PHONE_RE = /^\+?[0-9\s().-]+$/;

/** Strip control characters and HTML tags, normalise whitespace. */
export function sanitizeText(value: unknown, { multiline = false } = {}): string {
  if (typeof value !== "string") return "";
  let v = value.normalize("NFKC");
  v = v.replace(/<[^>]*>/g, ""); // drop anything that looks like markup
  v = v.replace(/[<>]/g, ""); // and any stray angle brackets
  if (multiline) {
    v = v.replace(/\r\n?/g, "\n");
    v = v.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "");
    v = v.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n");
  } else {
    v = v.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ");
  }
  return v.trim();
}

export function sanitizeInput(raw: Record<string, unknown>): SupportRequestInput {
  return {
    full_name: sanitizeText(raw.full_name),
    email: sanitizeText(raw.email).toLowerCase(),
    phone: sanitizeText(raw.phone),
    printer_type: sanitizeText(raw.printer_type),
    printer_model: sanitizeText(raw.printer_model),
    issue_type: sanitizeText(raw.issue_type),
    issue_description: sanitizeText(raw.issue_description, { multiline: true }),
  };
}

export function validateField(field: keyof SupportRequestInput, value: string): string | undefined {
  switch (field) {
    case "full_name":
      if (!value) return "Please enter your full name.";
      if (value.length < LIMITS.full_name.min) return "Name must be at least 2 characters.";
      if (value.length > LIMITS.full_name.max) return "Name must be 80 characters or fewer.";
      if (!NAME_RE.test(value)) return "Name can only contain letters, spaces, apostrophes, periods and hyphens.";
      return;
    case "email":
      if (!value) return "Please enter your email address.";
      if (value.length > LIMITS.email.max || !EMAIL_RE.test(value)) return "Please enter a valid email address.";
      return;
    case "phone": {
      if (!value) return "Please enter your phone number.";
      if (value.length > LIMITS.phone.max || !PHONE_RE.test(value)) return "Please enter a valid phone number.";
      const digits = value.replace(/\D/g, "").length;
      if (digits < LIMITS.phone.minDigits || digits > LIMITS.phone.maxDigits)
        return "Phone number should contain 7 to 15 digits.";
      return;
    }
    case "printer_type":
      if (!value) return "Please select your printer type.";
      if (!(PRINTER_TYPES as readonly string[]).includes(value)) return "Please select a valid printer type.";
      return;
    case "printer_model":
      if (value.length > LIMITS.printer_model.max) return "Printer model must be 60 characters or fewer.";
      return;
    case "issue_type":
      if (!value) return "Please select the issue you're experiencing.";
      if (!(ISSUE_TYPES as readonly string[]).includes(value)) return "Please select a valid issue.";
      return;
    case "issue_description":
      if (!value) return "Please describe the problem.";
      if (value.length < LIMITS.issue_description.min) return "Please add a little more detail (at least 10 characters).";
      if (value.length > LIMITS.issue_description.max) return "Description must be 2,000 characters or fewer.";
      if ((value.match(/https?:\/\/|www\./gi) || []).length > 2) return "Please remove links from your description.";
      return;
  }
}

export function validateInput(input: SupportRequestInput): FieldErrors {
  const errors: FieldErrors = {};
  (Object.keys(input) as (keyof SupportRequestInput)[]).forEach((key) => {
    const err = validateField(key, input[key]);
    if (err) errors[key] = err;
  });
  return errors;
}
