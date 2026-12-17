"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, ClipboardList, Copy, Headset, MessageCircle, Phone, RotateCcw, Send, X } from "lucide-react";
import { ESCALATION_PROMPT, GREETING, QUICK_REPLIES, contactReply, getBotReply, type BotReply } from "@/lib/chatbot";
import {
  AGENT_CHIP,
  CANCEL_CHIP,
  INTAKE_ORDER,
  INTAKE_QUESTIONS,
  SKIP_CHIP,
  cleanAnswer,
  detectContext,
  getLiveChatConfig,
  wantsHuman,
  type CustomerContext,
  type IntakeField,
  type TranscriptLine,
} from "@/lib/livechat";
import {
  LiveAgent,
  LiveAgentError,
  hasPendingLiveChat,
  type LiveDetail,
  type LiveHandlers,
  type LiveMessage,
  type LiveStatus,
} from "@/lib/live-agent";
import { site } from "@/lib/site";
import { sanitizeText } from "@/lib/validation";
import { storage } from "./hooks";
import { useSupport } from "./support/SupportProvider";

type Message = {
  id: number;
  from: "bot" | "user" | "agent";
  reply?: BotReply;
  text?: string;
  /** Live agent messages only. */
  agentName?: string;
  link?: { href: string; label: string };
  /** LiveChat event id, used to never render the same event twice. */
  key?: string;
};

type Live = { status: "idle" | "waiting" | "connected"; agentName?: string; queuePosition?: number };
type Intake = { pending: IntakeField[]; context: CustomerContext };

const AUTO_OPEN_DELAY_MS = 2_000;
const KEY_AUTO_OPENED = "pf_fixy_auto_opened";

/**
 * Live agent chat is switched off for now: no Live Agent button and no LiveChat connection.
 * The integration is untouched. Set this to true to bring it back.
 */
const LIVE_AGENT_ENABLED: boolean = false;

/** null when the LiveChat environment variables are not set: Fixy then behaves exactly as before. */
const LIVE_CONFIG = LIVE_AGENT_ENABLED ? getLiveChatConfig() : null;

const LIVE_REPLIES = {
  waiting: {
    text: "Thanks! I'm connecting you with a live support agent and have passed along your details. Please stay on this chat. You can add more information while you wait.",
  },
  offline: {
    text: `Our live agents are offline right now. You can ${
      site.phoneDisplay ? "call our technical support line or " : ""
    }submit a support request and the team can follow up, or keep going with me in the meantime.`,
    suggestions: QUICK_REPLIES.slice(0, 3),
  },
  resolved: {
    text: "This live chat has ended. Thanks for chatting with us. I'm Fixy, the automated assistant, and I'm here if you need anything else.",
    suggestions: [AGENT_CHIP, ...QUICK_REPLIES.slice(0, 2)],
  },
  error: {
    text: `Sorry, I couldn't connect you to a live agent right now. Please try again in a moment, or ${
      site.phoneDisplay ? "call our technical support line or " : ""
    }submit a support request and the team can follow up.`,
    suggestions: [AGENT_CHIP],
  },
  cancelled: {
    text: "No problem, I've cancelled that. What else can I help you with?",
    suggestions: QUICK_REPLIES.slice(0, 4),
  },
  sendFailed: {
    text: "That message couldn't be delivered. Please check your connection and send it again.",
  },
  rateLimited: {
    text: "You're sending messages very quickly. Please wait a few seconds and try again.",
  },
} satisfies Record<string, BotReply>;

const SUPPORT_BUTTON =
  "inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-brand/10 px-2 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white";

const SUPPORT_BUTTON_DISABLED =
  "inline-flex h-9 w-full cursor-not-allowed items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-brand/10 px-2 text-xs font-semibold text-brand opacity-60";

/**
 * Phone icon + number as one call target. Negative margins grow the touch area to 44px
 * without moving anything in the bar.
 */
const CALL_AREA =
  "group -mx-1.5 -my-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-2.5 transition hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand";

type AgentOption = "available" | "unavailable" | "hidden";

/**
 * Compact support options pinned above the message input for the whole conversation.
 * The number only exists when a verified (or local demo) number is configured, and
 * nothing here dials, navigates or opens anything until the customer clicks.
 */
function SupportBar({
  agent,
  onAgent,
  onForm,
}: {
  /** "unavailable" shows the option disabled; "hidden" leaves it out. */
  agent: AgentOption;
  onAgent: () => void;
  onForm: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);
  const [demoNote, setDemoNote] = useState(false);
  const demoTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
      window.clearTimeout(demoTimer.current);
    },
    []
  );

  function showDemoNote() {
    setDemoNote(true);
    window.clearTimeout(demoTimer.current);
    demoTimer.current = window.setTimeout(() => setDemoNote(false), 5_000);
  }

  function showCopied() {
    setCopied(true);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(false), 2_000);
  }

  /** Older browsers and blocked clipboard permissions: copy through a temporary field. */
  function copyWithSelection() {
    const field = document.createElement("textarea");
    field.value = site.phoneDisplay;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    field.remove();
    if (ok) showCopied();
  }

  function copyNumber() {
    if (!navigator.clipboard) {
      copyWithSelection();
      return;
    }
    navigator.clipboard.writeText(site.phoneDisplay).then(showCopied, copyWithSelection);
  }

  const callContent = (
    <>
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white"
        aria-hidden="true"
      >
        <Phone className="h-3.5 w-3.5" />
      </span>
      <span className="whitespace-nowrap text-[1.0625rem] font-bold leading-none tracking-tight text-brand tabular-nums group-hover:underline">
        {site.phoneDisplay}
      </span>
    </>
  );

  return (
    <section aria-label="Additional support options" className="relative shrink-0 border-t border-line/70 bg-white px-3 pt-2.5">
      {demoNote && (
        <p
          role="status"
          className="absolute inset-x-3 bottom-full mb-2 rounded-lg bg-navy px-3 py-2 text-xs leading-relaxed text-white shadow-lg"
        >
          <span className="font-semibold">Development only:</span> a verified number would open the phone app with{" "}
          <span className="whitespace-nowrap font-semibold">tel:{site.phoneDemoDial}</span>. No call is placed for the
          demo number.
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <p className="text-xs font-semibold text-ink">Need additional assistance?</p>
        {site.phoneDisplay && (
          <div className="flex items-center gap-1.5">
{site.phoneDial ? (
              <a
                href={`tel:${site.phoneDial}`}
                className={CALL_AREA}
                aria-label={`Call Toll-Free Support at ${site.phoneDisplay}`}
                title="Call Toll-Free Support"
              >
                {callContent}
              </a>
            ) : (
              // Demo number (local development only): never a tel: link. Clicking only
              // shows where a verified number would dial.
              <button
                type="button"
                onClick={showDemoNote}
                className={CALL_AREA}
                aria-label={`Call Toll-Free Support at ${site.phoneDisplay} (demo, calling disabled)`}
                title="Call Toll-Free Support (demo)"
              >
                {callContent}
              </button>
            )}
            {site.phoneIsPlaceholder && (
              <span
                className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase leading-none tracking-wide text-slate-500"
                title="Demo number for local testing: calling is disabled"
              >
                Demo
              </span>
            )}
            <button
              type="button"
              onClick={copyNumber}
              title={copied ? "Copied" : "Copy number"}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-500 transition hover:bg-brand/10 hover:text-brand"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="sr-only" aria-live="polite">
                {copied ? "Number copied" : "Copy number"}
              </span>
            </button>
          </div>
        )}
      </div>
      <div className={`mt-2 grid gap-2 ${agent === "hidden" ? "grid-cols-1" : "grid-cols-1 min-[340px]:grid-cols-2"}`}>
        {agent === "available" && (
          <button type="button" onClick={onAgent} className={SUPPORT_BUTTON}>
            <Headset className="h-3.5 w-3.5" aria-hidden="true" />
            Live Agent
          </button>
        )}
        {agent === "unavailable" && (
          <button
            type="button"
            disabled
            title="Live agent chat is not configured yet"
            aria-label="Live Agent (unavailable)"
            className={SUPPORT_BUTTON_DISABLED}
          >
            <Headset className="h-3.5 w-3.5" aria-hidden="true" />
            Live Agent
            <span className="hidden text-[0.65rem] font-medium sm:inline">(unavailable)</span>
          </button>
        )}
        <button type="button" onClick={onForm} className={SUPPORT_BUTTON}>
          <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
          Support Request
        </button>
      </div>
    </section>
  );
}

const NOOP_HANDLERS: LiveHandlers = { onStatus() {}, onMessage() {}, onTyping() {} };

let nextId = 1;
const initialMessages = (): Message[] => [
  { id: nextId++, from: "bot", reply: { text: GREETING, suggestions: QUICK_REPLIES } },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [live, setLive] = useState<Live>({ status: "idle" });
  const [intake, setIntake] = useState<Intake | null>(null);
  const [agentTyping, setAgentTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const autoOpenTimer = useRef<number | null>(null);
  const openedManually = useRef(false);
  const agentRef = useRef<LiveAgent | null>(null);
  const handlersRef = useRef<LiveHandlers>(NOOP_HANDLERS);
  const messagesRef = useRef<Message[]>(messages);
  const openRef = useRef(open);
  const wasOpen = useRef(false);
  /** Last live status announced in the conversation, so reconnects don't repeat it. */
  const announced = useRef("");
  const { openSupport, isOpen: supportOpen } = useSupport();

  const liveActive = live.status !== "idle";

  const closeChat = useCallback(() => {
    storage.set("session", KEY_AUTO_OPENED, "1");
    setOpen(false);
  }, []);

  const toggleChat = useCallback(() => {
    if (autoOpenTimer.current !== null) {
      window.clearTimeout(autoOpenTimer.current);
      autoOpenTimer.current = null;
    }
    storage.set("session", KEY_AUTO_OPENED, "1");
    openedManually.current = true;
    setOpen((v) => !v);
  }, []);

  // Auto-open Fixy ~2 seconds after initial visit, once per browser tab session.
  useEffect(() => {
    if (storage.get("session", KEY_AUTO_OPENED)) return;

    autoOpenTimer.current = window.setTimeout(() => {
      autoOpenTimer.current = null;
      if (storage.get("session", KEY_AUTO_OPENED)) return;
      if (document.body.dataset.overlay === "open") return;
      storage.set("session", KEY_AUTO_OPENED, "1");
      openedManually.current = false;
      setOpen(true);
    }, AUTO_OPEN_DELAY_MS);

    return () => {
      if (autoOpenTimer.current !== null) {
        window.clearTimeout(autoOpenTimer.current);
        autoOpenTimer.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (open) document.body.dataset.chat = "open";
    else delete document.body.dataset.chat;
  }, [open]);

  // Keep the newest message in view, but never scroll past the start of it: the welcome
  // message opens from its first line and a long answer is shown from its beginning.
  useEffect(() => {
    const list = listRef.current;
    const justOpened = open && !wasOpen.current;
    wasOpen.current = open;
    if (!list) return;
    const last = list.lastElementChild as HTMLElement | null;
    const bottom = list.scrollHeight - list.clientHeight;
    const top = messages.length <= 1 && !typing && !agentTyping ? 0 : Math.min(bottom, last ? last.offsetTop - 12 : bottom);
    list.scrollTo({ top: Math.max(0, top), behavior: justOpened ? "auto" : "smooth" });
  }, [messages, typing, agentTyping, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.body.dataset.overlay) closeChat();
    };
    document.addEventListener("keydown", onKey);
    let focusTimer: number | undefined;
    // Only move focus automatically when the visitor opened Fixy themselves.
    if (openedManually.current && window.matchMedia("(min-width: 640px)").matches) {
      focusTimer = window.setTimeout(() => inputRef.current?.focus(), 250);
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
    };
  }, [open, closeChat]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  /* ------------------------------ Live agent ------------------------------ */

  function pushBot(reply: BotReply) {
    setMessages((m) => [...m, { id: nextId++, from: "bot", reply }]);
  }

  /** Bring the panel forward when something happens in a live chat. */
  function revealChat() {
    if (openRef.current) return;
    storage.set("session", KEY_AUTO_OPENED, "1");
    setOpen(true);
  }

  function onLiveStatus(status: LiveStatus, detail: LiveDetail) {
    setTyping(false);
    if (status === "waiting" || status === "connected") {
      setLive({ status, ...detail });
      const key = status === "connected" ? `connected:${detail.agentName}` : "waiting";
      if (announced.current !== key) {
        announced.current = key;
        pushBot(
          status === "connected"
            ? { text: `${detail.agentName} has joined the chat. You're now chatting with a live support agent.` }
            : LIVE_REPLIES.waiting
        );
      }
      revealChat();
      return;
    }
    announced.current = "";
    setLive({ status: "idle" });
    setIntake(null);
    setAgentTyping(false);
    if (status !== "idle") pushBot(LIVE_REPLIES[status]);
  }

  function onLiveMessage(message: LiveMessage) {
    setMessages((m) =>
      m.some((x) => x.key === message.key) ? m : [...m, { id: nextId++, ...message }]
    );
    if (message.from !== "agent") return;
    setAgentTyping(false);
    revealChat();
  }

  function onLiveTyping(isTyping: boolean) {
    setAgentTyping(isTyping);
  }

  // Keep refs current for the long-lived LiveAgent callbacks.
  useEffect(() => {
    handlersRef.current = { onStatus: onLiveStatus, onMessage: onLiveMessage, onTyping: onLiveTyping };
    messagesRef.current = messages;
    openRef.current = open;
  });

  // One LiveChat controller per page. It connects only when a visitor asks for a
  // person, or to restore a live chat that was in progress before a refresh.
  useEffect(() => {
    if (!LIVE_CONFIG) return;
    const agent = new LiveAgent(LIVE_CONFIG, () => handlersRef.current);
    agentRef.current = agent;
    if (hasPendingLiveChat()) void agent.restore();
    return () => {
      agentRef.current = null;
      agent.destroy();
    };
  }, []);

  // Tell LiveChat the customer has read the agent's messages.
  useEffect(() => {
    if (open && liveActive) agentRef.current?.markSeen();
  }, [open, liveActive, messages]);

  function askIntake(field: IntakeField, first: boolean) {
    const question = INTAKE_QUESTIONS[field];
    pushBot({
      text: first
        ? `A support agent is available. Before I connect you, a few quick questions. ${question.text}`
        : question.text,
      suggestions: question.suggestions,
    });
  }

  function startLive(context: CustomerContext) {
    const agent = agentRef.current;
    if (!agent) return;
    const transcript: TranscriptLine[] = messagesRef.current
      .filter((m) => m.from !== "agent")
      .map((m) => ({
        from: m.from === "user" ? ("Customer" as const) : ("Fixy" as const),
        text: (m.from === "user" ? m.text : m.reply?.text) || "",
      }));
    setTyping(true);
    void agent.start(context, transcript).finally(() => setTyping(false));
  }

  /** Check agent availability, then collect any details Fixy doesn't have yet. */
  function requestAgent() {
    const agent = agentRef.current;
    if (!agent || liveActive || intake || typing) return;
    timers.current.forEach((t) => window.clearTimeout(t));
    setTyping(true);
    agent.connect().then(
      (availability) => {
        setTyping(false);
        if (availability === "offline") {
          pushBot(LIVE_REPLIES.offline);
          return;
        }
        const context = detectContext(
          messagesRef.current.filter((m) => m.from === "user").map((m) => m.text || "")
        );
        const pending = INTAKE_ORDER.filter((field) => !context[field]);
        if (pending.length === 0) {
          startLive(context);
        } else {
          setIntake({ pending, context });
          askIntake(pending[0], true);
        }
      },
      (err: unknown) => {
        if (err instanceof LiveAgentError && err.code === "CANCELLED") return;
        setTyping(false);
        pushBot(LIVE_REPLIES.error);
      }
    );
  }

  function answerIntake(current: Intake, answer: string) {
    const lower = answer.toLowerCase();
    if (lower === CANCEL_CHIP.toLowerCase()) {
      setIntake(null);
      void agentRef.current?.end({ silent: true });
      pushBot(LIVE_REPLIES.cancelled);
      return;
    }
    const [field, ...rest] = current.pending;
    const value = lower === SKIP_CHIP.toLowerCase() ? "" : cleanAnswer(field, answer);
    const context = { ...current.context, [field]: value };
    if (rest.length > 0) {
      setIntake({ pending: rest, context });
      askIntake(rest[0], false);
    } else {
      setIntake(null);
      startLive(context);
    }
  }

  function send(text: string) {
    const clean = text.trim().slice(0, 300);
    if (!clean) return;

    // Human agent mode: Fixy's automated answers are paused, everything goes to the agent.
    if (liveActive) {
      const safe = sanitizeText(clean);
      const agent = agentRef.current;
      if (!safe || !agent) return;
      setMessages((m) => [...m, { id: nextId++, from: "user", text: safe }]);
      setInput("");
      agent.send(safe).catch((err: unknown) => {
        pushBot(
          err instanceof LiveAgentError && err.code === "RATE_LIMITED"
            ? LIVE_REPLIES.rateLimited
            : LIVE_REPLIES.sendFailed
        );
      });
      return;
    }

    if (typing) return;

    if (intake) {
      const safe = sanitizeText(clean);
      if (!safe) return;
      setMessages((m) => [...m, { id: nextId++, from: "user", text: safe }]);
      setInput("");
      answerIntake(intake, safe);
      return;
    }

    setMessages((m) => [...m, { id: nextId++, from: "user", text: clean }]);
    setInput("");

    if (LIVE_CONFIG && (clean === AGENT_CHIP || wantsHuman(clean))) {
      requestAgent();
      return;
    }

    setTyping(true);
    const options = { liveAgent: LIVE_CONFIG !== null, phone: site.phoneDisplay !== "" };
    // Asking for a person always gets the contact answer, never a troubleshooting guide.
    const reply = wantsHuman(clean) ? contactReply(options, clean) : getBotReply(clean, options);
    const delay = 650 + Math.min(900, reply.text.length * 4);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, { id: nextId++, from: "bot", reply }]);
      }, delay)
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  function reset() {
    timers.current.forEach((t) => window.clearTimeout(t));
    // Restart also closes a live chat (or a pending request) without duplicating it later.
    void agentRef.current?.end({ silent: true });
    announced.current = "";
    setTyping(false);
    setAgentTyping(false);
    setIntake(null);
    setLive({ status: "idle" });
    setMessages(initialMessages());
  }

  const lastBotId = [...messages].reverse().find((m) => m.from !== "user")?.id;
  // Not tied to the typing indicator, so the persistent bar doesn't reflow on every answer.
  const canOfferAgent = LIVE_CONFIG !== null && !liveActive && !intake;
  // Without LiveChat configured the option is shown disabled in development (so the full
  // layout can be reviewed) and left out of production builds. It never fakes a connection.
  const agentOption: AgentOption = canOfferAgent
    ? "available"
    : LIVE_AGENT_ENABLED && LIVE_CONFIG === null && process.env.NODE_ENV !== "production"
      ? "unavailable"
      : "hidden";
  const subtitle =
    live.status === "connected"
      ? `Chatting with ${live.agentName}`
      : live.status === "waiting"
        ? live.queuePosition
          ? `Waiting for an agent · position ${live.queuePosition}`
          : "Waiting for a support agent…"
        : "Your Printer Support Assistant";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Fixy, your printer support assistant"
            className="fixed inset-x-3 bottom-[5.25rem] z-[55] flex max-h-[min(600px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-16px_rgb(7_20_38/0.35)] ring-1 ring-slate-900/5 sm:inset-x-auto sm:bottom-[6.25rem] sm:right-6 sm:w-[396px]"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Header */}
            <header className="relative flex shrink-0 items-center gap-3 bg-gradient-to-r from-navy to-navy-3 px-4 py-3.5 text-white">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-cyan shadow-sm">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[1rem] font-bold leading-tight">Fixy</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                  <span className="truncate">{subtitle}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label={liveActive ? "End live chat and restart conversation" : "Restart conversation with Fixy"}
                title={liveActive ? "End live chat and restart" : "Restart conversation"}
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={closeChat}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close Fixy chat"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Messages */}
            <div
              ref={listRef}
              className="relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-surface px-4 py-5"
              aria-live="polite"
              aria-relevant="additions"
            >
              {messages.map((m) =>
                m.from === "user" ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-sm leading-relaxed text-white">
                      <span className="sr-only">You said: </span>
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex gap-2.5"
                  >
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan"
                      aria-hidden="true"
                    >
                      {m.from === "agent" ? <Headset className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0 max-w-[88%]">
                      <div className="rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-sm">
                        <span className="sr-only">{m.from === "agent" ? `${m.agentName}: ` : "Fixy: "}</span>
                        {m.from === "agent" ? (
                          <p className="whitespace-pre-line break-words">
                            {m.text}
                            {m.link && (
                              <>
                                {" "}
                                <a
                                  href={m.link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-brand underline"
                                >
                                  {m.link.label}
                                </a>
                              </>
                            )}
                          </p>
                        ) : (
                          <p>{m.reply?.text}</p>
                        )}
                        {m.reply?.steps && (
                          <ol className="mt-2.5 space-y-1.5">
                            {m.reply.steps.map((s, i) => (
                              <li key={s} className="flex gap-2">
                                <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[0.7rem] font-bold text-brand">
                                  {i + 1}
                                </span>
                                <span>{s}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                        {m.reply?.steps && m.reply.escalate && (
                          <p className="mt-3 border-t border-line/70 pt-2.5 text-xs leading-relaxed text-slate-500">
                            {ESCALATION_PROMPT}
                          </p>
                        )}
                      </div>
                      {m.id === lastBotId && !typing && m.reply?.suggestions && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {m.reply.suggestions.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => send(s)}
                              className="rounded-full bg-white px-3 py-1.5 text-left text-xs font-medium text-brand shadow-sm ring-1 ring-brand/20 transition hover:bg-brand hover:text-white hover:ring-brand"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              )}
              {(typing || agentTyping) && (
                <div
                  className="flex gap-2.5"
                  aria-label={agentTyping && !typing ? `${live.agentName || "Support agent"} is typing` : "Fixy is typing"}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan"
                    aria-hidden="true"
                  >
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-white px-4 py-3.5 shadow-sm">
                    {[0, 0.15, 0.3].map((d) => (
                      <span
                        key={d}
                        className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400"
                        style={{ animationDelay: `${d}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <SupportBar agent={agentOption} onAgent={() => send(AGENT_CHIP)} onForm={() => openSupport()} />

            {/* Input */}
            <form onSubmit={onSubmit} className="shrink-0 bg-white px-3 pb-3 pt-2">
              <div className="flex items-center gap-2">
                <label htmlFor="chat-input" className="sr-only">
                  {liveActive ? "Message the support agent" : "Ask Fixy a question"}
                </label>
                <input
                  ref={inputRef}
                  id="chat-input"
                  type="text"
                  value={input}
                  maxLength={300}
                  autoComplete="off"
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (liveActive) agentRef.current?.setSneakPeek(e.target.value);
                  }}
                  placeholder={liveActive ? "Type your message..." : "Ask Fixy a question..."}
                  className="field !h-11 flex-1 !rounded-xl"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || (typing && !liveActive)}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white transition hover:bg-brand-dark disabled:opacity-40"
                  aria-label={liveActive ? "Send message to the support agent" : "Send message to Fixy"}
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[0.7rem] text-slate-500">
                {liveActive
                  ? "Live support chat. Don't share passwords, codes or payment details."
                  : "Automated assistant · not a live agent. Don't share personal or payment details."}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        type="button"
        onClick={toggleChat}
        aria-expanded={open}
        aria-label={open ? "Close Fixy support assistant" : "Open Fixy support assistant"}
        className={`fixed bottom-4 right-4 z-[56] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan text-white shadow-[0_14px_30px_-8px_rgb(37_99_235/0.55)] transition-opacity sm:bottom-6 sm:right-6 ${
          supportOpen ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "chat"}
            initial={{ rotate: -45, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 45, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="relative"
          >
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </>
  );
}
