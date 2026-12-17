import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#logo-g)" />
      {/* abstract printer: body + emerging page with a check */}
      <rect x="9" y="14" width="22" height="11" rx="3.5" fill="#fff" fillOpacity="0.95" />
      <rect x="13" y="8" width="14" height="5" rx="1.5" fill="#fff" fillOpacity="0.55" />
      <rect x="13" y="21" width="14" height="12" rx="2" fill="#fff" />
      <path d="M16.5 27 l2.4 2.4 l4.6 -4.8" stroke="#2563EB" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="27.5" cy="17.5" r="1.4" fill="#06B6D4" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-[1.3rem] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        FixYour<span className="text-cyan">Printing</span>
      </span>
    </span>
  );
}

/**
 * Displays the support phone number as a tap-to-call link.
 * Renders nothing when no number is configured (see src/lib/site.ts).
 */
export function PhoneNumber({
  className = "",
  iconClassName = "h-4 w-4",
  showDemoLabel = false,
  demoClassName = "",
}: {
  className?: string;
  iconClassName?: string;
  showDemoLabel?: boolean;
  demoClassName?: string;
}) {
  if (!site.phoneDisplay) return null;
  const label = site.phoneIsPlaceholder
    ? `Call ${site.phoneDisplay} (demo number)`
    : `Call ${site.phoneDisplay}`;
  const inner = (
    <>
      <Phone className={iconClassName} aria-hidden="true" />
      <span>{site.phoneDisplay}</span>
      {showDemoLabel && site.phoneIsPlaceholder && (
        <span
          className={`rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${demoClassName}`}
          aria-hidden="true"
        >
          Demo
        </span>
      )}
    </>
  );
  if (site.phoneDial) {
    return (
      <a
        href={`tel:${site.phoneDial}`}
        className={`inline-flex items-center gap-2 ${className}`}
        aria-label={label}
        title={site.phoneIsPlaceholder ? "Demo number" : undefined}
      >
        {inner}
      </a>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-label={label} title="Demo placeholder number">
      {inner}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "center",
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span className={`eyebrow ${dark ? "!text-cyan" : ""}`}>
        <span className={`h-px w-6 ${dark ? "bg-cyan" : "bg-brand"}`} aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        id={id}
        className={`mt-4 text-[1.85rem] font-bold leading-[1.15] sm:text-4xl lg:text-[2.6rem] ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-slate-300" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
