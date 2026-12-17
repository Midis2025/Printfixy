/**
 * Central site configuration.
 *
 * Replace the placeholder phone number and email here when real contact
 * details are available. Every component reads from this file, so a single
 * change updates the header, hero, contact section, chatbot and footer.
 */
export const site = {
  name: "FixYourPrinting",
  tagline: "Printer support made simple",
  description:
    "Get help with printer setup, installation, wireless connectivity and common printing problems. Find practical guidance and submit a support request through our simple support platform.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /** Demo placeholder: not an operational number. */
  phoneDisplay: "1-800-XXX-XXXX",
  /** Set to a real dialable number (e.g. "+18005551234") to enable tap-to-call. Empty = no tel: link. */
  phoneDial: "",
  /** Demo placeholder email address. */
  email: "support@example.com",
  /** Set to false once real contact details are configured. */
  contactIsPlaceholder: true,
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Troubleshooting", href: "/troubleshooting" },
  { label: "Printer Setup", href: "/printer-setup" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
