import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info, Lightbulb } from "lucide-react";
import { Reveal, SupportButton } from "@/components/client-ui";
import ContactCta from "@/components/ContactCta";
import DeviceArt from "@/components/illustrations/DeviceArt";
import PageHero from "@/components/PageHero";
import { getIssueBySlug, getRelatedIssues, issues } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return issues.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/troubleshooting/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) return {};

  return {
    title: `${issue.title} — Troubleshooting Guide`,
    description: `${issue.summary} Review common causes and step-by-step guidance from ${site.name}.`,
    alternates: { canonical: `/troubleshooting/${issue.slug}` },
  };
}

export default async function TroubleshootingIssuePage({
  params,
}: PageProps<"/troubleshooting/[slug]">) {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) notFound();

  const related = getRelatedIssues(issue);
  const Icon = issue.icon;

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Troubleshooting", href: "/troubleshooting" },
          { label: issue.title },
        ]}
        eyebrow="Troubleshooting guide"
        title={issue.title}
        description={issue.intro}
        primaryCtaLabel="Get Technical Support"
        primaryCtaIssue={issue.issue}
        secondaryCta={{ label: "All Troubleshooting Guides", href: "/troubleshooting" }}
        aside={
          <div className="card relative overflow-hidden border-white/10 bg-navy-2/90 p-5 shadow-2xl">
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-cyan text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan">Topic</p>
                <p className="font-display text-sm font-bold text-white">{issue.issue}</p>
              </div>
            </div>
            <div className="relative mt-4 aspect-[16/10] w-full">
              <DeviceArt kind={issue.illustration} className="h-full w-full" />
            </div>
          </div>
        }
      />

      <section className="section-y bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          {/* Main guide */}
          <div className="space-y-8">
            <Reveal>
              <div className="card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-ink sm:text-2xl">Common Causes</h2>
                <p className="mt-2 text-sm text-muted">
                  Review these frequent causes to narrow down why this issue is happening.
                </p>
                <ul className="mt-5 grid gap-2.5">
                  {issue.causes.map((c) => (
                    <li
                      key={c}
                      className="flex gap-3 rounded-xl bg-surface px-4 py-3 text-[0.9375rem] leading-relaxed text-ink"
                    >
                      <span className="mt-[0.5rem] h-2 w-2 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-ink sm:text-2xl">Step-by-Step Troubleshooting</h2>
                <p className="mt-2 text-sm text-muted">
                  Work through these steps in order, testing after each change.
                </p>
                <ol className="mt-6 space-y-4">
                  {issue.steps.map((step, i) => (
                    <li key={step} className="flex gap-4 text-[0.9375rem] leading-relaxed text-ink">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>

                {issue.note && (
                  <div className="mt-7 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm leading-relaxed text-amber-900">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{issue.note}</span>
                  </div>
                )}

                <p className="mt-7 flex gap-2.5 border-t border-line pt-5 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    These are general steps that apply to many printers. Menus and options differ between devices, so
                    check your printer&apos;s manual for model-specific instructions. Some problems, such as hardware
                    faults, may need hands-on repair.
                  </span>
                </p>
              </div>
            </Reveal>

            <div>
              <Link
                href="/troubleshooting"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all troubleshooting issues
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <Reveal delay={0.08}>
              <div className="card overflow-hidden p-6">
                <span className="eyebrow">Request help</span>
                <h2 className="mt-3 text-xl font-bold text-ink">Still Experiencing This Issue?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Share your printer type and what happened when you tried these steps so our team can review it.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <SupportButton issue={issue.issue} className="btn btn-primary w-full">
                    Get Technical Support
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SupportButton>
                  <Link href="/printer-setup" className="btn btn-outline w-full">
                    View Printer Setup Guide
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="card p-6">
                <h2 className="text-lg font-bold text-ink">Related Troubleshooting</h2>
                <ul className="mt-4 divide-y divide-line">
                  {related.map((rel) => {
                    const RelIcon = rel.icon;
                    return (
                      <li key={rel.slug}>
                        <Link
                          href={`/troubleshooting/${rel.slug}`}
                          className="group flex items-center justify-between gap-3 py-3.5 text-sm font-semibold text-ink transition-colors hover:text-brand"
                        >
                          <span className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                              <RelIcon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span>{rel.title}</span>
                          </span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <ContactCta
        issue={issue.issue}
        secondaryHref="/contact"
        secondaryLabel="Visit Contact Page"
        bg="bg-white"
      />
    </>
  );
}
