import Link from "next/link";
import { Mail } from "lucide-react";
import { issues, services } from "@/lib/content";
import { navLinks, site } from "@/lib/site";
import { Logo, PhoneNumber } from "../ui";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
      <div className="container-x pb-24 pt-16 sm:pb-10 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr_1.2fr] lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="FixYourPrinting home" className="inline-block rounded-lg">
              <Logo dark />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              An independent printer support platform offering practical guidance for setup, connectivity and common
              printing problems, plus a simple way to request help.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-500">
              Not affiliated with any printer manufacturer. Product names are not used on this website.
            </p>
          </div>

          <FooterCol title="Quick Links">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Support Services">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <Link href={s.href || "/services"} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Common Issues">
            {issues.slice(0, 6).map((i) => (
              <li key={i.id}>
                <Link href={`/troubleshooting/${i.slug}`} className="transition-colors hover:text-white">
                  {i.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            <li>
              <PhoneNumber
                className="font-semibold text-white"
                iconClassName="h-4 w-4 text-cyan"
                showDemoLabel
                demoClassName="bg-white/10 text-slate-300"
              />
            </li>
            <li>
              <span className="inline-flex items-center gap-2 break-all">
                <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {site.email}
              </span>
            </li>
            {site.contactIsPlaceholder && (
              <li className="text-xs leading-relaxed text-slate-500">
                {site.phoneIsPlaceholder ? "Phone number and email shown are placeholders." : "The email address shown is a placeholder."} Please use the{" "}
                <Link href="/contact" className="text-slate-300 underline underline-offset-2 hover:text-white">
                  support request form
                </Link>
                .
              </li>
            )}
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}
