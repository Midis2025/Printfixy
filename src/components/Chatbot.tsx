"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ClipboardList, MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { GREETING, QUICK_REPLIES, getBotReply, type BotReply } from "@/lib/chatbot";
import { useSupport } from "./support/SupportProvider";

type Message = { id: number; from: "bot" | "user"; reply?: BotReply; text?: string };

let nextId = 1;
const initialMessages = (): Message[] => [
  { id: nextId++, from: "bot", reply: { text: GREETING, suggestions: QUICK_REPLIES } },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const { openSupport, isOpen: supportOpen } = useSupport();

  useEffect(() => {
    if (open) document.body.dataset.chat = "open";
    else delete document.body.dataset.chat;
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.body.dataset.overlay) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
    }, 250);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  function send(text: string) {
    const clean = text.trim().slice(0, 300);
    if (!clean || typing) return;
    setMessages((m) => [...m, { id: nextId++, from: "user", text: clean }]);
    setInput("");
    setTyping(true);
    const reply = getBotReply(clean);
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
    setTyping(false);
    setMessages(initialMessages());
  }

  const lastBotId = [...messages].reverse().find((m) => m.from === "bot")?.id;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Automated printer support assistant"
            className="fixed inset-x-3 bottom-[5.25rem] z-[55] sm:bottom-[6.25rem] flex max-h-[min(620px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[0_30px_80px_-20px_rgb(7_20_38/0.45)] sm:inset-x-auto sm:right-6 sm:w-[390px]"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Header */}
            <header className="relative flex shrink-0 items-center gap-3 overflow-hidden bg-navy px-4 py-3.5 text-white">
              <div className="pointer-events-none absolute -right-10 -top-14 h-32 w-32 rounded-full bg-brand/50 blur-2xl" />
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-cyan">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="relative min-w-0 flex-1">
                <p className="font-display text-[0.95rem] font-bold leading-tight">Printer Support Assistant</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                  Automated · not a live agent
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Restart conversation"
                title="Restart conversation"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 space-y-4 overflow-y-auto overscroll-contain bg-surface px-4 py-5"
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
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan" aria-hidden="true">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 max-w-[88%]">
                      <div className="rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-sm">
                        <span className="sr-only">Assistant: </span>
                        <p>{m.reply?.text}</p>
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
                        {m.reply?.offerForm && (
                          <button
                            type="button"
                            onClick={() => openSupport()}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand/10 px-3 py-2 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
                          >
                            <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                            Submit a support request
                          </button>
                        )}
                      </div>
                      {m.id === lastBotId && !typing && m.reply?.suggestions && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {m.reply.suggestions.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => send(s)}
                              className="rounded-full border border-brand/25 bg-white px-3 py-1.5 text-xs font-medium text-brand transition hover:border-brand hover:bg-brand hover:text-white"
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
              {typing && (
                <div className="flex gap-2.5" aria-label="Assistant is typing">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan" aria-hidden="true">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3.5">
                    {[0, 0.15, 0.3].map((d) => (
                      <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" style={{ animationDelay: `${d}s` }} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="shrink-0 border-t border-line bg-white p-3">
              <div className="flex items-center gap-2">
                <label htmlFor="chat-input" className="sr-only">
                  Type your question
                </label>
                <input
                  ref={inputRef}
                  id="chat-input"
                  type="text"
                  value={input}
                  maxLength={300}
                  autoComplete="off"
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  className="field !h-11 flex-1 !rounded-xl"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white transition hover:bg-brand-dark disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[0.7rem] text-slate-400">
                Automated answers for general guidance only. Don&apos;t share personal or payment details here.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close support assistant" : "Open support assistant"}
        className={`fixed bottom-4 right-4 z-[56] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan text-white shadow-[0_14px_30px_-8px_rgb(37_99_235/0.65)] transition-opacity sm:bottom-6 sm:right-6 ${
          supportOpen ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        {!open && (
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-brand/40" aria-hidden="true" />
        )}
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
