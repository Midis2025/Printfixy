import Image from "next/image";
import { ArrowRight, CircleCheck } from "lucide-react";
import { SupportButton } from "../client-ui";
import { site } from "@/lib/site";
import { PhoneNumber } from "../ui";

const topics = ["Setup & installation", "Wi-Fi connectivity", "Troubleshooting guidance"];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-navy text-white sm:min-h-[660px] lg:min-h-[720px]"
    >
      {/* Full-bleed background printer photography */}
      <Image
        src="/images/printers/hero-workspace.jpg"
        alt="Modern unbranded printer on an architectural office desk in a dark workspace"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[72%_center] sm:object-[70%_center] lg:object-right"
      />

      {/* Directional navy-to-blue scrim for crisp text legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/35 max-md:bg-gradient-to-b max-md:from-navy/92 max-md:via-navy/82 max-md:to-navy/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy/75 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/60 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative py-28 sm:py-32 lg:py-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
            Independent printer support platform
          </span>

          <h1
            id="hero-title"
            className="mt-6 text-[2.25rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
          >
            Printer Problems?{" "}
            <span className="bg-gradient-to-r from-[#60A5FA] to-cyan bg-clip-text text-transparent">
              Let&apos;s Get You Printing Again.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Get help with printer setup, installation, wireless connectivity and common printing problems. Find
            practical guidance and submit a support request through our simple support platform.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <SupportButton className="btn btn-primary !h-[3.25rem] !px-7">
              Get Technical Support
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SupportButton>
            <a href="#services" className="btn btn-ghost-dark !h-[3.25rem] !px-7">
              Explore Our Services
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-200">
            <PhoneNumber
              className="font-semibold text-white"
              iconClassName="h-4 w-4 text-cyan"
              showDemoLabel
              demoClassName="bg-white/15 text-slate-200"
            />
            {site.phoneDisplay && <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />}
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {topics.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
