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
 * When it is missing or not a valid number, no call option is offered and the
 * site keeps its clearly labelled demo placeholder.
 */
function readSupportPhone(): { display: string; dial: string } | null {
  const raw = (process.env.NEXT_PUBLIC_SUPPORT_PHONE || "").trim();
  if (!raw || raw.length > 25 || !/^\+?[0-9\s().-]+$/.test(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  // North American numbers written without a country code get +1; others must include "+".
  const dial = raw.startsWith("+")
    ? `+${digits}`
    : digits.length === 10
      ? `+1${digits}`
      : digits.length === 11 && digits.startsWith("1")
        ? `+${digits}`
        : digits;
  return { display: raw, dial };
}

const supportPhone = readSupportPhone();

export const site = {
  name: "FixYourPrinting",
  tagline: "Printer support made simple",
  description:
    "Get help with printer setup, installation, wireless connectivity and common printing problems. Find practical guidance and submit a support request through our simple support platform.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /** The verified number, or a demo placeholder that is not an operational number. */
  phoneDisplay: supportPhone ? supportPhone.display : "1-800-XXX-XXXX",
  /** Dialable form used in tel: links. Empty = no verified number, so no tel: link anywhere. */
  phoneDial: supportPhone ? supportPhone.dial : "",
  /** True until NEXT_PUBLIC_SUPPORT_PHONE holds a valid number. */
  phoneIsPlaceholder: supportPhone === null,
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
