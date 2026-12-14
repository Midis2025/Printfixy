import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { PhotoEntrance } from "../MediaFrame";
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
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <PhotoEntrance className="order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-2xl bg-navy shadow-[var(--shadow-lift)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src="/images/printers/office-environment.jpg"
                alt="Modern office printing station with an unbranded multifunction printer alongside a workstation monitor and laptop"
                width={1344}
                height={756}
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2 font-medium text-white">
                <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
                Independent Support Platform
              </span>
              <span className="text-slate-400">Setup · Connectivity · Diagnostics</span>
            </div>
          </div>
        </PhotoEntrance>

        <Reveal className="order-1 lg:order-2" delay={0.08}>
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
