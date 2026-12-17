/**
 * Central site configuration.
 *
 * Set the phone number with NEXT_PUBLIC_SUPPORT_PHONE and replace the
 * placeholder email here when real contact details are available. Every component reads from this file, so a single
 * change updates the header, hero, contact section, chatbot and footer.
 */
/**
 * The support phone number comes from NEXT_PUBLIC_SUPPORT_PHONE (for example
 * "1-800-555-0123" or "+18005550123"). It is shown exactly as written and used
 * for every tap-to-call link on the site and in the chatbot, so changing that
 * one value updates the number and the dialing link everywhere.
 *
 * Until the real business number is available, the fictional DEMO_PHONE stands
 * in for it: it is the fallback in development and in Vercel preview deployments,
 * and it is always labelled "Demo". A production deployment shows a number only
 * when NEXT_PUBLIC_SUPPORT_PHONE is set.
 */
const DEMO_PHONE = "1-800-555-0123";

function readSupportPhone(): { display: string; dial: string; demo: boolean } | null {
  const fallback =
    process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ? DEMO_PHONE : "";
  const raw = (process.env.NEXT_PUBLIC_SUPPORT_PHONE || fallback).trim();
  if (!raw || raw.length > 25 || !/^\+?[0-9\s().-]+$/.test(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  // International dialing format (E.164 style): North American numbers written without a
  // country code get +1; other numbers must be written with a leading "+".
  const dial = raw.startsWith("+")
    ? `+${digits}`
    : digits.length === 10
      ? `+1${digits}`
      : digits.length === 11 && digits.startsWith("1")
        ? `+${digits}`
        : digits;
  // 555-0100 to 555-0199 is reserved for fiction: such a number reaches nobody, so it is
  // always labelled "Demo" wherever it is shown.
  const demo = /^1?\d{3}55501\d{2}$/.test(digits);
  return { display: raw, dial, demo };
}

const supportPhone = readSupportPhone();

export const site = {
  name: "FixYourPrinting",
  tagline: "Printer support made simple",
  description:
    "Get help with printer setup, installation, wireless connectivity and common printing problems. Find practical guidance and submit a support request through our simple support platform.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /** The number as it should be displayed. Empty = none, and no phone is shown anywhere. */
  phoneDisplay: supportPhone ? supportPhone.display : "",
  /** Dialable form used in tel: links (for example "+18005550123"). Empty = no number, so no tel: link. */
  phoneDial: supportPhone ? supportPhone.dial : "",
  /** True for the fictional demo number: shown with a "Demo" label until the real number replaces it. */
  phoneIsPlaceholder: supportPhone !== null && supportPhone.demo,
  /** Demo placeholder email address. */
  email: "support@example.com",
  /** Set to false once the real email address is configured. */
  contactIsPlaceholder: true,
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Troubleshooting", href: "/troubleshooting" },
  { label: "Printer Setup", href: "/printer-setup" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
