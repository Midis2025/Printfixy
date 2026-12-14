import Link from "next/link";
import { ArrowRight, ClipboardList, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, SupportButton } from "../client-ui";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y bg-surface">
      <div className="container-x">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-brand/35 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 left-10 h-[320px] w-[320px] rounded-full bg-cyan/20 blur-[100px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div>
                <span className="eyebrow !text-cyan">
                  <span className="h-px w-6 bg-cyan" aria-hidden="true" />
                  Contact
                </span>
                <h2 id="contact-title" className="mt-4 text-[1.85rem] font-bold leading-[1.15] text-white sm:text-4xl lg:text-[2.6rem]">
                  Need Assistance With a Printer Issue?
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                  Submit your support request and share a few details about the problem you&apos;re experiencing.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <SupportButton className="btn btn-primary !h-[3.25rem] !px-6">
                    Get Technical Support
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SupportButton>
                  <Link href="/faq" className="btn btn-ghost-dark !h-[3.25rem] !px-6">
                    Browse FAQs
                  </Link>
                </div>
              </div>

              <ul className="grid gap-3">
                <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-slate-400">Toll-free number</p>
                      <p className="mt-0.5 font-display text-lg font-bold text-white">
                        {site.phoneDial ? (
                          <a href={`tel:${site.phoneDial}`} className="hover:text-cyan">
                            {site.phoneDisplay}
                          </a>
                        ) : (
                          site.phoneDisplay
                        )}
                      </p>
                      {site.contactIsPlaceholder && (
                        <p className="mt-1 text-xs text-slate-400">Demo placeholder. This line is not yet active.</p>
                      )}
                    </div>
                  </div>
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-[#7AA7FF]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-slate-400">Email</p>
                      <p className="mt-0.5 break-all font-display text-lg font-bold text-white">{site.email}</p>
                      {site.contactIsPlaceholder && (
                        <p className="mt-1 text-xs text-slate-400">Placeholder address, to be updated.</p>
                      )}
                    </div>
                  </div>
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                      <ClipboardList className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-400">Support request form</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-200">
                        The recommended way to reach us. Describe your issue and we can follow up.
                      </p>
                      <SupportButton className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:text-white">
                        Open the form <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </SupportButton>
                    </div>
                  </div>
                </li>
                <li className="flex items-center gap-3 px-1 text-sm text-slate-400">
                  <MessageCircle className="h-4 w-4 text-cyan" aria-hidden="true" />
                  Quick questions? Try the automated assistant in the corner.
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
