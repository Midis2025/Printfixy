/**
 * Central site configuration.
 *
 * Set the phone number with NEXT_PUBLIC_SUPPORT_PHONE and replace the
 * placeholder email here when real contact details are available. Every component reads from this file, so a single
 * change updates the header, hero, contact section, chatbot and footer.
 */
/**
 * The verified support phone number comes from NEXT_PUBLIC_SUPPORT_PHONE
 * (for example "1-800-555-0123" or "+18005550123"). It is shown exactly as
 * written and used for every tap-to-call link on the site and in the chatbot.
 * When it is missing or not a valid number, no phone number or call option is
 * shown anywhere.
 */
function readSupportPhone(): { display: string; dial: string; demo: boolean; demoDial: string } | null {
  const raw = (process.env.NEXT_PUBLIC_SUPPORT_PHONE || "").trim();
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
  // 555-0100 to 555-0199 is reserved for fiction. Such a number is a local demo only:
  // it is labelled "Demo", never becomes a tel: link, and production builds ignore it.
  if (/^1?\d{3}55501\d{2}$/.test(digits)) {
    return process.env.NODE_ENV === "production" ? null : { display: raw, dial: "", demo: true, demoDial: dial };
  }
  return { display: raw, dial, demo: false, demoDial: "" };
}

const supportPhone = readSupportPhone();

export const site = {
  name: "FixYourPrinting",
  tagline: "Printer support made simple",
  description:
    "Get help with printer setup, installation, wireless connectivity and common printing problems. Find practical guidance and submit a support request through our simple support platform.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /** The verified number as it should be displayed. Empty = none, and no phone is shown anywhere. */
  phoneDisplay: supportPhone ? supportPhone.display : "",
  /** Dialable form used in tel: links. Empty = no verified number, so no tel: link anywhere. */
  phoneDial: supportPhone ? supportPhone.dial : "",
  /** True for a fictional demo number (local development only): shown with a "Demo" label, not dialable. */
  phoneIsPlaceholder: supportPhone !== null && supportPhone.demo,
  /** Where the demo number would dial. Only for the development notice; never used in a tel: link. */
  phoneDemoDial: supportPhone ? supportPhone.demoDial : "",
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
