import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import HowItWorks from "@/components/sections/HowItWorks";
import PrinterTypes from "@/components/sections/PrinterTypes";
import WhyChoose from "@/components/sections/WhyChoose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name}, an independent printer support platform providing clear setup, connectivity and troubleshooting guidance.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About us"
        title="Clear, Independent Printer Support Guidance"
        description="We focus on plain-language troubleshooting and an accessible support request process for everyday home and office printing needs."
        bgImage="/images/printers/office-environment.jpg"
        bgAlt="Modern architectural technology workspace with an unbranded multifunction printer and workstation"
        primaryCtaLabel="Get Technical Support"
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />
      <About />
      <WhyChoose />
      <PrinterTypes />
      <HowItWorks />
      <Contact />
    </>
  );
}
