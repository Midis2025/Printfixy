import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IssueType } from "@/lib/validation";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";
import { SupportButton } from "./client-ui";

export default function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  primaryCtaLabel,
  primaryCtaIssue,
  secondaryCta,
  aside,
  compact = false,
}: {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaIssue?: IssueType;
  secondaryCta?: { label: string; href: string };
  aside?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-brand/30 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-25%] left-[-10%] h-[340px] w-[340px] rounded-full bg-cyan/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div
        className={`container-x relative ${
          compact ? "pb-12 pt-28 sm:pb-14 sm:pt-32" : "pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
        }`}
      >
        <div className={aside ? "grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12" : "max-w-3xl"}>
          <div>
            <Breadcrumbs items={breadcrumbs} dark />
            {eyebrow && (
              <span className="eyebrow !text-cyan">
                <span className="h-px w-6 bg-cyan" aria-hidden="true" />
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 text-[2.1rem] font-extrabold leading-[1.1] sm:text-4xl lg:text-[3rem]">{title}</h1>
            {description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>
            )}

            {(primaryCtaLabel || secondaryCta) && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {primaryCtaLabel && (
                  <SupportButton issue={primaryCtaIssue} className="btn btn-primary !h-[3.125rem] !px-6">
                    {primaryCtaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SupportButton>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className="btn btn-ghost-dark !h-[3.125rem] !px-6">
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {aside && <div className="relative mx-auto w-full max-w-[440px]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
