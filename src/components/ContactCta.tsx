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
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  issue?: IssueType;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="section-y relative isolate overflow-hidden bg-gradient-to-br from-navy via-navy-2 to-navy-3 text-white">
      <div className="container-x">
        <Reveal>
          <div className="lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <span className="eyebrow !text-cyan">
                <span className="h-px w-6 bg-cyan" aria-hidden="true" />
                {eyebrow}
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">{title}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{description}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <SupportButton issue={issue} className="btn btn-primary !h-[3.125rem] !px-7">
                Get Technical Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SupportButton>
              <Link href={secondaryHref} className="btn btn-ghost-dark !h-[3.125rem] !px-7">
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
