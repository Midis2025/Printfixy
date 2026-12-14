import { ArrowRight, CircleCheck, ListChecks, Wifi } from "lucide-react";
import HeroPrinter from "../illustrations/HeroPrinter";
import { SupportButton } from "../client-ui";
import { PhoneNumber } from "../ui";

const topics = ["Setup & installation", "Wi-Fi connectivity", "Troubleshooting guidance"];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy text-white">
      {/* Background */}
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand/30 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-cyan/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="container-x relative grid items-center gap-12 pb-20 pt-32 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-40">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Independent printer support platform
          </span>

          <h1
            id="hero-title"
            className="mt-6 text-[2.35rem] font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.5rem]"
          >
            Printer Problems?{" "}
            <span className="bg-gradient-to-r from-[#60A5FA] to-cyan bg-clip-text text-transparent">
              Let&apos;s Get You Printing Again.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Get help with printer setup, installation, wireless connectivity and common printing problems. Find
            practical guidance and submit a support request through our simple support platform.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <SupportButton className="btn btn-primary !h-[3.25rem] !px-6">
              Get Technical Support
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SupportButton>
            <a href="#services" className="btn btn-ghost-dark !h-[3.25rem] !px-6">
              Explore Our Services
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">
            <PhoneNumber
              className="font-semibold text-white"
              iconClassName="h-4 w-4 text-cyan"
              showDemoLabel
              demoClassName="bg-white/10 text-slate-300"
            />
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {topics.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <HeroPrinter className="animate-float-slow relative z-0 h-auto w-full" />

          <div
            className="animate-float absolute left-0 top-[8%] z-10 hidden w-[200px] rounded-2xl border border-white/10 bg-navy-2/80 p-3.5 shadow-2xl backdrop-blur-md sm:block"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
                <Wifi className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-slate-400">Wi-Fi connection</p>
                <p className="text-sm font-semibold">Signal detected</p>
              </div>
            </div>
            <div className="mt-3 flex gap-1">
              {[1, 1, 1, 1, 0.3].map((o, i) => (
                <span key={i} className="h-1.5 flex-1 rounded-full bg-cyan" style={{ opacity: o }} />
              ))}
            </div>
          </div>

          <div
            className="animate-float-slow absolute bottom-[6%] right-0 z-10 hidden w-[210px] rounded-2xl border border-white/10 bg-navy-2/80 p-3.5 shadow-2xl backdrop-blur-md sm:block"
            style={{ animationDelay: "1.5s" }}
            aria-hidden="true"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/20 text-[#7AA7FF]">
                <ListChecks className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-slate-400">Print queue</p>
                <p className="text-sm font-semibold">Ready to print</p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Printer online
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Paper loaded
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
