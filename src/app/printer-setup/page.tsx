import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";
import { Reveal, SupportButton } from "@/components/client-ui";
import ContactCta from "@/components/ContactCta";
import ConnectedSetup from "@/components/illustrations/ConnectedSetup";
import DeviceArt from "@/components/illustrations/DeviceArt";
import PageHero from "@/components/PageHero";
import { printerSetupGuides } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Printer Setup Guide",
  description: `Step-by-step printer setup guidance from ${site.name}: initial unboxing, wireless Wi-Fi setup, USB connection, driver installation, computer configuration, network setup and scanner setup.`,
  alternates: { canonical: "/printer-setup" },
};

export default function PrinterSetupPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Printer Setup" }]}
        eyebrow="Printer setup"
        title="Step-by-Step Printer Setup & Configuration"
        description="Follow clear, brand-neutral instructions for unboxing a new printer, connecting via Wi-Fi or USB, installing drivers, and configuring your computer and scanner."
        primaryCtaLabel="Request Setup Assistance"
        primaryCtaIssue="Printer Setup"
        secondaryCta={{ label: "Troubleshooting Guides", href: "/troubleshooting" }}
        aside={
          <ConnectedSetup className="h-auto w-full rounded-[1.5rem] border border-white/10 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)]" />
        }
      />

      {/* Quick section jump links */}
      <section className="border-b border-line bg-white py-5">
        <div className="container-x">
          <nav aria-label="Setup sections" className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-muted">Jump to:</span>
            {printerSetupGuides.map((section, idx) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand/40 hover:text-brand sm:text-sm"
              >
                {idx + 1}. {section.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-x space-y-8">
          {printerSetupGuides.map((guide, index) => (
            <Reveal key={guide.id} delay={0.04}>
              <article
                id={guide.id}
                className="card scroll-mt-24 overflow-hidden p-6 sm:p-8 lg:grid lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-10"
              >
                <div className="mb-6 lg:mb-0">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-navy-3">
                    <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
                    <DeviceArt kind={guide.illustration} className="absolute inset-0 h-full w-full p-4" />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <SupportButton issue="Printer Setup" className="text-sm font-semibold text-brand hover:text-brand-dark">
                      Need help with this step?
                    </SupportButton>
                    {guide.relatedIssueSlug && (
                      <Link
                        href={`/troubleshooting/${guide.relatedIssueSlug}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink"
                      >
                        Related troubleshooting
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>

                <div>
                  <span className="eyebrow">Step {index + 1} of {printerSetupGuides.length}</span>
                  <h2 className="mt-2 text-2xl font-bold text-ink sm:text-[1.65rem]">{guide.title}</h2>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{guide.summary}</p>

                  <ol className="mt-6 space-y-3">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={step} className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-ink">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                          {stepIndex + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>

                  {guide.tip && (
                    <div className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{guide.tip}</span>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta
        issue="Printer Setup"
        title="Need Personalised Setup Assistance?"
        description="Submit a support request with your printer type and operating system, and our team can review it with you."
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
        bg="bg-white"
      />
    </>
  );
}
