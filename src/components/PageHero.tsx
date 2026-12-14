import Image from "next/image";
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
  bgImage,
  bgAlt,
  bgPosition = "object-[65%_center] md:object-right",
  primaryCtaLabel,
  primaryCtaIssue,
  secondaryCta,
  compact = false,
}: {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
  bgImage: string;
  bgAlt: string;
  bgPosition?: string;
  primaryCtaLabel?: string;
  primaryCtaIssue?: IssueType;
  secondaryCta?: { label: string; href: string };
  compact?: boolean;
}) {
  return (
    <section
      className={`relative isolate flex items-center overflow-hidden bg-navy text-white ${
        compact ? "min-h-[250px] sm:min-h-[290px]" : "min-h-[360px] sm:min-h-[420px] lg:min-h-[460px]"
      }`}
    >
      {/* Full-bleed background printer photograph */}
      <Image
        src={bgImage}
        alt={bgAlt}
        fill
        preload
        sizes="100vw"
        className={`object-cover ${bgPosition}`}
      />

      {/* Directional navy-to-blue gradient overlay for readable white typography */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/45 max-md:bg-gradient-to-b max-md:from-navy/92 max-md:via-navy/85 max-md:to-navy/75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy/70 to-transparent"
        aria-hidden="true"
      />

      <div
        className={`container-x relative ${
          compact ? "pb-12 pt-28 sm:pb-14 sm:pt-32" : "pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
        }`}
      >
        <div className="max-w-2xl">
          <Breadcrumbs items={breadcrumbs} dark />
          {eyebrow && (
            <span className="eyebrow !text-cyan">
              <span className="h-px w-6 bg-cyan" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.12] sm:text-4xl lg:text-[2.9rem]">{title}</h1>
          {description && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{description}</p>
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
      </div>
    </section>
  );
}
