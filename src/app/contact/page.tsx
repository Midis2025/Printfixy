import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone, Printer } from "lucide-react";
import { Reveal } from "@/components/client-ui";
import PageHero from "@/components/PageHero";
import ContactFormPanel from "@/components/support/ContactFormPanel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support Request",
  description: `Contact ${site.name} or submit a printer technical support request using our online form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Contact & Submit a Support Request"
        description="Share a few details about your printer and the issue you're experiencing. Submitting the form is the recommended way to request support."
        bgImage="/images/printers/network-printer.jpg"
        bgAlt="Unbranded networked office printer connected beside a local Ethernet switch on a modern workstation"
        secondaryCta={{ label: "Browse FAQs", href: "/faq" }}
      />

      <section className="section-y bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          {/* Contact info column */}
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7">
                <span className="eyebrow">Contact details</span>
                <h2 className="mt-3 text-xl font-bold text-ink">How to Reach Us</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Use the support request form on this page to send your printer issue directly to our team.
                </p>

                <ul className="mt-6 space-y-4">
                  {site.phoneDisplay && (
                    <li className="rounded-xl bg-surface p-4">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan/15 text-brand">
                          <Phone className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Toll-free number</p>
                            {site.phoneIsPlaceholder && (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-800">
                                Demo Placeholder
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-display text-lg font-bold text-ink">
                            {site.phoneDial ? (
                              <a href={`tel:${site.phoneDial}`} className="hover:text-brand">
                                {site.phoneDisplay}
                              </a>
                            ) : (
                              site.phoneDisplay
                            )}
                          </p>
                          {site.phoneIsPlaceholder && (
                            <p className="mt-1 text-xs leading-relaxed text-muted">
                              This demo placeholder number is not an active phone line. Please submit the support form.
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  )}

                  <li className="rounded-xl bg-surface p-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Email</p>
                        <p className="mt-1 break-all font-display text-base font-bold text-ink">{site.email}</p>
                        {site.contactIsPlaceholder && (
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            Placeholder address, to be updated.
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-cyan">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">Fixy — Automated Support Assistant</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Have a quick question about offline errors, Wi-Fi setup or paper jams? Ask Fixy in the bottom
                      corner or check our troubleshooting guides.
                    </p>
                    <Link
                      href="/troubleshooting"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
                    >
                      View troubleshooting guides
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Shared Support Request Form */}
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)]">
              <div className="bg-gradient-to-r from-navy via-navy-2 to-navy-3 px-6 py-6 text-white sm:px-8">
                <div className="flex items-start gap-4">
                  <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-cyan sm:flex">
                    <Printer className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold sm:text-2xl">Submit a Support Request</h2>
                    <p className="mt-1 text-sm text-slate-300">
                      Fill in your contact details and printer issue below so our team can review your request.
                    </p>
                  </div>
                </div>
              </div>

              <ContactFormPanel />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
