"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";
import type { IssueType } from "@/lib/validation";
import SupportProvider, { useSupport } from "./support/SupportProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SupportProvider>{children}</SupportProvider>
    </MotionConfig>
  );
}

/** Any button that opens the support request popup. */
export function SupportButton({
  children,
  className = "btn btn-primary",
  issue,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  issue?: IssueType;
  ariaLabel?: string;
}) {
  const { openSupport } = useSupport();
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={() => openSupport({ issue })}
    >
      {children}
    </button>
  );
}

/** Subtle fade-up when an element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.6, 0.35, 1] }}
    >
      {children}
    </Comp>
  );
}
