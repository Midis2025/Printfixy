"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Printer, X } from "lucide-react";
import type { IssueType } from "@/lib/validation";
import { useDialogA11y, useScrollLock } from "../hooks";
import SupportForm from "./SupportForm";

type Props = {
  open: boolean;
  presetIssue?: IssueType;
  onClose: () => void;
  onSubmitted: () => void;
};

export default function SupportModal({ open, presetIssue, onClose, onSubmitted }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useScrollLock(open);
  useDialogA11y(open, dialogRef, onClose, firstFieldRef);

  function handleSubmitted() {
    setSubmitted(true);
    onSubmitted();
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="support-title"
            aria-describedby="support-desc"
            className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[640px] flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_80px_-20px_rgb(7_20_38/0.55)] sm:max-h-[calc(100dvh-3rem)]"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-navy px-5 pb-5 pt-5 text-white sm:px-7 sm:pt-6">
              <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand/40 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-cyan/25 blur-3xl" />
              <div className="relative flex items-start gap-4 pr-10">
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-cyan sm:flex">
                  <Printer className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="support-title" className="text-xl font-bold sm:text-2xl">
                    {submitted ? "Request Submitted" : "Need Help With Your Printer?"}
                  </h2>
                  <p id="support-desc" className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {submitted
                      ? "Thank you for the details. Your support request has been received."
                      : "Tell us what's happening. Submit your request and provide a few details so your issue can be reviewed."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white sm:right-4 sm:top-4"
                aria-label="Close support request form"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto overscroll-contain">
              <SupportForm
                presetIssue={presetIssue}
                onSubmitted={handleSubmitted}
                onCancel={onClose}
                onNavigate={onClose}
                firstFieldRef={firstFieldRef}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
