"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Info, Lightbulb, X } from "lucide-react";
import { issues, type CommonIssue } from "@/lib/content";
import { Reveal } from "../client-ui";
import { SectionHeading } from "../ui";
import { useSupport } from "../support/SupportProvider";
import { useDialogA11y, useScrollLock } from "../hooks";

export default function Issues({
  mode = "dialog",
  hideHeading = false,
  showOverviewLink = true,
  bg = "bg-white",
}: {
  mode?: "dialog" | "link";
  hideHeading?: boolean;
  showOverviewLink?: boolean;
  bg?: "bg-white" | "bg-surface";
}) {
  const [selected, setSelected] = useState<CommonIssue | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const cardClass =
    "group relative flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lift)]";

  return (
    <section id="issues" aria-labelledby={hideHeading ? undefined : "issues-title"} className={`section-y relative ${bg}`}>
      <div className="container-x">
        {!hideHeading && (
          <Reveal>
            <SectionHeading
              id="issues-title"
              eyebrow="Common issues"
              title="What Problem Are You Experiencing?"
              description="Select a common issue to explore troubleshooting guidance."
            />
          </Reveal>
        )}

        <ul className={`${hideHeading ? "" : "mt-14 "}grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4`}>
          {issues.map((issue, i) => {
            const Icon = issue.icon;
            const inner = (
              <>
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy to-navy-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="relative flex w-full items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-brand transition-colors duration-300 group-hover:bg-white/10 group-hover:text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-slate-300 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                    aria-hidden="true"
                  />
                </span>
                <span className="relative mt-5 font-display text-base font-bold leading-snug text-ink transition-colors duration-300 group-hover:text-white">
                  {issue.title}
                </span>
                <span className="relative mt-1.5 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-slate-300">
                  {issue.summary}
                </span>
                <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors duration-300 group-hover:text-cyan">
                  View guidance
                </span>
              </>
            );

            return (
              <Reveal as="li" key={issue.id} delay={(i % 4) * 0.05} className="h-full">
                {mode === "link" ? (
                  <Link href={`/troubleshooting/${issue.slug}`} className={cardClass}>
                    {inner}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelected(issue)}
                    aria-haspopup="dialog"
                    className={cardClass}
                  >
                    {inner}
                  </button>
                )}
              </Reveal>
            );
          })}
        </ul>

        {mode === "dialog" && showOverviewLink && (
          <Reveal className="mt-10 flex justify-center">
            <Link href="/troubleshooting" className="btn btn-outline">
              View All Troubleshooting Guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </div>

      {mode === "dialog" && <IssueDialog issue={selected} onClose={close} />}
    </section>
  );
}

function IssueDialog({ issue, onClose }: { issue: CommonIssue | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { openSupport } = useSupport();
  const open = Boolean(issue);
  useScrollLock(open);
  useDialogA11y(open, ref, onClose);

  return (
    <AnimatePresence>
      {issue && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="issue-dialog-title"
            className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[680px] flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_80px_-20px_rgb(7_20_38/0.55)] sm:max-h-[calc(100dvh-3rem)]"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <div className="relative flex shrink-0 items-start gap-4 border-b border-line px-5 py-5 sm:px-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-cyan text-white">
                <issue.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="pr-10">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Troubleshooting guide</p>
                <h3 id="issue-dialog-title" className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                  {issue.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-surface hover:text-ink sm:right-4 sm:top-4"
                aria-label="Close troubleshooting guide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
              <p className="text-[0.9375rem] leading-relaxed text-muted">{issue.summary}</p>

              <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-ink">Common causes</h4>
              <ul className="mt-3 grid gap-2">
                {issue.causes.map((c) => (
                  <li key={c} className="flex gap-3 rounded-xl bg-surface px-4 py-2.5 text-sm leading-relaxed text-ink">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>

              <h4 className="mt-7 text-sm font-bold uppercase tracking-wide text-ink">Try these steps</h4>
              <ol className="mt-3 space-y-3">
                {issue.steps.map((s, i) => (
                  <li key={s} className="flex gap-3.5 text-sm leading-relaxed text-ink">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>

              {issue.note && (
                <div className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{issue.note}</span>
                </div>
              )}

              <p className="mt-6 flex gap-2.5 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                These are general steps that apply to many printers. Menus and options differ between devices, so
                check your printer&apos;s manual for model-specific instructions. Some problems, such as hardware
                faults, may need hands-on repair.
              </p>
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-line bg-surface/60 px-5 py-4 min-[440px]:flex-row min-[440px]:items-center min-[440px]:justify-between sm:px-7">
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={onClose} className="btn btn-outline">
                  Close
                </button>
                <Link
                  href={`/troubleshooting/${issue.slug}`}
                  onClick={onClose}
                  className="text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  Open full guide page
                </Link>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const preset = issue.issue;
                  onClose();
                  openSupport({ issue: preset });
                }}
              >
                Get Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
