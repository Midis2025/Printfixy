import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IssueType } from "@/lib/validation";
import { Reveal, SupportButton } from "./client-ui";

export default function ContactCta({
  eyebrow = "Need more help?",
  title = "Still Having Trouble With Your Printer?",
  description = "Submit a support request with your printer type and what you've already tried, and our team can review your issue.",
  issue,
  secondaryHref = "/contact",
  secondaryLabel = "Go to Contact Page",
  bg = "bg-white",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  issue?: IssueType;
  secondaryHref?: string;
  secondaryLabel?: string;
  bg?: "bg-white" | "bg-surface";
}) {
  return (
    <section className={`section-y ${bg}`}>
      <div className="container-x">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-white sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full bg-brand/35 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-28 left-10 h-[280px] w-[280px] rounded-full bg-cyan/20 blur-[100px]" />

            <div className="relative max-w-2xl">
              <span className="eyebrow !text-cyan">
                <span className="h-px w-6 bg-cyan" aria-hidden="true" />
                {eyebrow}
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">{title}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{description}</p>
            </div>

            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <SupportButton issue={issue} className="btn btn-primary !h-[3.125rem] !px-6">
                Get Technical Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SupportButton>
              <Link href={secondaryHref} className="btn btn-ghost-dark !h-[3.125rem] !px-6">
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
