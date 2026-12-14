import { CircleCheck } from "lucide-react";
import ConnectedSetup from "../illustrations/ConnectedSetup";
import { Reveal } from "../client-ui";
import { SectionHeading } from "../ui";

const points = [
  "Plain-language guidance for common printer problems",
  "Help topics covering setup, connectivity, printing and scanning",
  "A simple form to submit a support request when you need more help",
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-brand/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-cyan/[0.08] blur-[100px]" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-[560px]">
            <ConnectedSetup className="h-auto w-full rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(7_20_38/0.45)]" />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.1}>
          <SectionHeading
            id="about-title"
            align="left"
            eyebrow="About us"
            title="Making Printer Support Simpler"
          />
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            We aim to make printer-related technical support easier to understand. From initial setup and wireless
            connectivity to common printing issues, our platform provides accessible guidance and a straightforward way
            to submit support requests.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We are an independent support platform and are not affiliated with any printer manufacturer. Our
            guidance is general in nature and is designed to help you understand what might be going wrong before you
            decide on next steps.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[0.9375rem] text-ink">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
