"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { IssueType } from "@/lib/validation";
import { storage } from "../hooks";
import SupportModal from "./SupportModal";

type OpenOptions = { issue?: IssueType };

type SupportContextValue = {
  openSupport: (opts?: OpenOptions) => void;
  closeSupport: () => void;
  markSubmitted: () => void;
  isOpen: boolean;
};

const SupportContext = createContext<SupportContextValue | null>(null);

export function useSupport() {
  const ctx = useContext(SupportContext);
  if (!ctx) throw new Error("useSupport must be used inside <SupportProvider>");
  return ctx;
}

/** Popup timing rules. */
const AUTO_OPEN_DELAY_MS = 15_000;
const RETRY_DELAY_MS = 10_000;
const SUBMITTED_SNOOZE_MS = 30 * 24 * 60 * 60 * 1000; // don't auto-prompt for 30 days after a submission
const KEY_DISMISSED = "pf_support_popup_dismissed"; // sessionStorage
const KEY_SUBMITTED = "pf_support_submitted_at"; // localStorage

export default function SupportProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<IssueType | undefined>();
  const [openCount, setOpenCount] = useState(0);

  const openSupport = useCallback((opts?: OpenOptions) => {
    setPreset(opts?.issue);
    setOpenCount((n) => n + 1);
    setIsOpen(true);
    // A visitor who opened the form themselves shouldn't also get the automatic popup.
    storage.set("session", KEY_DISMISSED, "1");
  }, []);

  const closeSupport = useCallback(() => {
    setIsOpen(false);
    storage.set("session", KEY_DISMISSED, "1");
  }, []);

  const markSubmitted = useCallback(() => {
    storage.set("local", KEY_SUBMITTED, String(Date.now()));
  }, []);

  // Automatic popup: once per browser session, after 15s, never over another overlay.
  useEffect(() => {
    if (storage.get("session", KEY_DISMISSED)) return;
    const submittedAt = Number(storage.get("local", KEY_SUBMITTED) || 0);
    if (submittedAt && Date.now() - submittedAt < SUBMITTED_SNOOZE_MS) return;

    let timer: number;
    const attempt = () => {
      if (storage.get("session", KEY_DISMISSED)) return;
      if (document.body.dataset.overlay === "open" || document.body.dataset.chat === "open") {
        timer = window.setTimeout(attempt, RETRY_DELAY_MS);
        return;
      }
      setPreset(undefined);
      setOpenCount((n) => n + 1);
      setIsOpen(true);
      storage.set("session", KEY_DISMISSED, "1");
    };
    timer = window.setTimeout(attempt, AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const value = useMemo(
    () => ({ openSupport, closeSupport, markSubmitted, isOpen }),
    [openSupport, closeSupport, markSubmitted, isOpen]
  );

  return (
    <SupportContext.Provider value={value}>
      {children}
      <SupportModal
        key={openCount}
        open={isOpen}
        presetIssue={preset}
        onClose={closeSupport}
        onSubmitted={markSubmitted}
      />
    </SupportContext.Provider>
  );
}
