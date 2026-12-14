import { ArrowRight } from "lucide-react";
import { steps } from "@/lib/content";
import { Reveal, SupportButton } from "../client-ui";
import { SectionHeading } from "../ui";

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section-y relative isolate overflow-hidden bg-navy">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            id="how-title"
            dark
            eyebrow="How it works"
            title="Getting Support Is Simple"
            description="Three straightforward steps from describing your problem to having it reviewed."
          />
        </Reveal>

        <ol className="relative mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Connector line (desktop) */}
          <span
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[2.25rem] hidden h-px bg-gradient-to-r from-brand via-cyan to-brand opacity-60 md:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal as="li" key={step.title} delay={i * 0.12} className="relative">
                <div className="flex h-full flex-col items-center rounded-[var(--radius-card)] px-4 text-center">
                  <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-white/10 bg-navy-2 text-cyan shadow-[0_0_0_8px_rgb(7_20_38)]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-slate-300">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-14 flex justify-center">
          <SupportButton className="btn btn-primary">
            Start a Support Request
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </SupportButton>
        </Reveal>
      </div>
    </section>
  );
}
