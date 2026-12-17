/**
 * Browser-side controller for the human agent handoff, built on the official
 * LiveChat Customer SDK (@livechat/customer-sdk, Customer Chat API 3.6).
 *
 * It has no UI. Chatbot.tsx renders everything inside the existing Fixy panel,
 * so the default LiveChat widget is never loaded.
 *
 * The SDK is imported lazily: visitors who never ask for a person do not open
 * a LiveChat connection at all.
 */

import type { Chat, ChatUser, Event as LcEvent } from "@livechat/customer-sdk";
import {
  buildHandoffMessage,
  toSessionFields,
  type CustomerContext,
  type LiveChatConfig,
  type TranscriptLine,
} from "./livechat";
import { sanitizeText } from "./validation";

type Sdk = ReturnType<typeof import("@livechat/customer-sdk").init>;

export type LiveStatus = "idle" | "waiting" | "connected" | "offline" | "resolved" | "error";

export type LiveDetail = { agentName?: string; queuePosition?: number };

export type LiveMessage = {
  key: string;
  from: "agent" | "user";
  text: string;
  agentName?: string;
  link?: { href: string; label: string };
};

export type LiveHandlers = {
  onStatus(status: LiveStatus, detail: LiveDetail): void;
  onMessage(message: LiveMessage): void;
  onTyping(isTyping: boolean): void;
};

/** Marks "a live chat is in progress" so it can be restored after a refresh. Holds no personal data. */
const FLAG_KEY = "pf_live_agent";
/** customId prefix of the context message sent to the agent; never rendered to the customer. */
const CONTEXT_PREFIX = "pf-ctx-";
const CONNECT_TIMEOUT_MS = 20_000;
const END_TIMEOUT_MS = 5_000;
const SEND_WINDOW_MS = 10_000;
const SEND_MAX_PER_WINDOW = 8;
const SNEAK_PEEK_INTERVAL_MS = 1_500;
const MAX_INCOMING_CHARS = 4_000;
const DEFAULT_AGENT_NAME = "Support agent";

/** Disconnection reasons after which the SDK instance cannot be used again. */
const FATAL_REASONS = new Set([
  "customer_banned",
  "customer_temporarily_blocked",
  "license_expired",
  "license_not_found",
  "too_many_connections",
  "unsupported_version",
]);

const flag = {
  has(): boolean {
    try {
      return localStorage.getItem(FLAG_KEY) === "1";
    } catch {
      return false;
    }
  },
  set(on: boolean) {
    try {
      if (on) localStorage.setItem(FLAG_KEY, "1");
      else localStorage.removeItem(FLAG_KEY);
    } catch {
      /* storage can be blocked; the chat still works for this page view */
    }
  },
};

export function hasPendingLiveChat(): boolean {
  return flag.has();
}

function randomId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

function errorCode(err: unknown): string {
  return err && typeof err === "object" && "code" in err ? String((err as { code: unknown }).code) : "";
}

export class LiveAgentError extends Error {
  constructor(public code: "RATE_LIMITED" | "NOT_LIVE" | "CANCELLED" | "TIMEOUT" | "FATAL" | "OFFLINE") {
    super(code);
    this.name = "LiveAgentError";
  }
}

export class LiveAgent {
  private sdk: Sdk | null = null;
  private sdkPromise: Promise<Sdk> | null = null;
  /** Bumped on every teardown so late callbacks from an old session are ignored. */
  private generation = 0;
  private destroyed = false;

  private status: LiveStatus = "idle";
  private online = false;
  private socketUp = false;
  private customerId = "";
  private chatId = "";
  private threadActive = false;
  private busy = false;

  private agents = new Map<string, string>();
  private seenEvents = new Set<string>();
  private sentCustomIds = new Set<string>();
  private sendTimes: number[] = [];
  private lastAgentEventAt = "";
  private lastSneakPeekAt = 0;
  private waiters: { resolve: () => void; reject: (err: Error) => void }[] = [];

  constructor(
    private readonly config: LiveChatConfig,
    private readonly handlers: () => LiveHandlers
  ) {}

  isLive(): boolean {
    return this.status === "waiting" || this.status === "connected";
  }

  /* ------------------------------- Lifecycle ------------------------------ */

  /** Opens the connection and reports whether agents are accepting chats. */
  async connect(): Promise<"online" | "offline"> {
    if (this.isLive()) return "online";
    const generation = this.generation;
    try {
      await this.ensureSdk();
      await this.waitConnected();
    } catch (err) {
      if (generation === this.generation) this.teardown();
      if (err instanceof LiveAgentError && err.code === "OFFLINE") return "offline";
      throw err;
    }
    if (this.online) return "online";
    this.teardown();
    return "offline";
  }

  /** Starts (or resumes) the customer's chat and hands the collected context to the agent. */
  async start(context: CustomerContext, transcript: TranscriptLine[]): Promise<void> {
    if (this.busy || this.isLive()) return; // never create a duplicate conversation
    this.busy = true;
    const generation = this.generation;
    try {
      const sdk = await this.ensureSdk();
      await this.waitConnected();

      await sdk
        .updateCustomer({ sessionFields: toSessionFields(context, window.location.pathname) })
        .catch(() => undefined);

      const event = {
        type: "message" as const,
        text: buildHandoffMessage(context, transcript),
        customId: `${CONTEXT_PREFIX}${randomId()}`,
        properties: {},
      };

      // A customer can only ever have one chat: reuse it instead of starting another.
      const { chatsSummary } = await sdk.listChats({ limit: 1 });
      const existing = chatsSummary[0];
      let chat: Chat;
      if (!existing) {
        chat = await sdk.startChat({ chat: { thread: { events: [event] } } });
      } else if (existing.active) {
        const sent = await sdk.sendEvent({ chatId: existing.id, event });
        this.seenEvents.add(sent.id);
        chat = (await sdk.getChat({ chatId: existing.id })) as Chat;
      } else {
        chat = await sdk.resumeChat({ chat: { id: existing.id, thread: { events: [event] } } });
      }
      if (generation !== this.generation) return;
      this.adopt(chat);
    } catch (err) {
      if (generation !== this.generation) return;
      const code = errorCode(err);
      if (code === "GROUPS_OFFLINE" || code === "GROUP_OFFLINE" || code === "USERS_LIMIT_REACHED") {
        this.finish("offline");
      } else if (code === "CHAT_ALREADY_ACTIVE" || code === "CHAT_LIMIT_REACHED") {
        // Another tab won the race; attach to the chat that already exists.
        const recovered = await this.sync();
        if (!recovered && generation === this.generation) this.finish("error");
      } else {
        this.finish("error");
      }
    } finally {
      if (generation === this.generation) this.busy = false;
    }
  }

  /** Re-attaches to a live chat after a page refresh or navigation. */
  async restore(): Promise<void> {
    if (!flag.has() || this.busy || this.isLive()) return;
    this.busy = true;
    const generation = this.generation;
    try {
      const sdk = await this.ensureSdk();
      await this.waitConnected();
      const { chatsSummary } = await sdk.listChats({ limit: 1 });
      if (generation !== this.generation) return;
      const existing = chatsSummary[0];
      if (existing?.active) {
        const chat = (await sdk.getChat({ chatId: existing.id })) as Chat;
        if (generation !== this.generation) return;
        this.adopt(chat);
      } else {
        // The agent closed the chat while the customer was away (or the identity is new).
        this.finish(existing ? "resolved" : "idle");
      }
    } catch {
      // Temporary failure: keep the flag so the next page view can try again.
      if (generation === this.generation) this.teardown();
    } finally {
      if (generation === this.generation) this.busy = false;
    }
  }

  async send(text: string): Promise<void> {
    const sdk = this.sdk;
    if (!sdk || !this.chatId || !this.threadActive) throw new LiveAgentError("NOT_LIVE");

    const now = Date.now();
    this.sendTimes = this.sendTimes.filter((t) => now - t < SEND_WINDOW_MS);
    if (this.sendTimes.length >= SEND_MAX_PER_WINDOW) throw new LiveAgentError("RATE_LIMITED");
    this.sendTimes.push(now);

    const customId = randomId();
    this.sentCustomIds.add(customId);
    const sent = await sdk.sendEvent({
      chatId: this.chatId,
      event: { type: "message", text, customId, properties: {} },
    });
    this.seenEvents.add(sent.id);
  }

  /** Closes the chat. `silent` skips the "resolved" notification (used by Restart). */
  async end({ silent = false } = {}): Promise<void> {
    const sdk = this.sdk;
    const chatId = this.chatId;
    const wasActive = this.threadActive;
    if (silent) this.generation++; // stop listening before the server confirms
    if (sdk && chatId && wasActive) {
      try {
        await Promise.race([
          sdk.deactivateChat({ id: chatId }),
          new Promise((resolve) => window.setTimeout(resolve, END_TIMEOUT_MS)),
        ]);
      } catch {
        /* the chat may already be closed */
      }
    }
    if (silent) {
      flag.set(false);
      this.status = "idle";
      this.teardown();
    } else if (this.isLive()) {
      this.finish("resolved");
    }
  }

  /** Shows the agent what the customer is typing (standard LiveChat sneak peek). */
  setSneakPeek(text: string) {
    const now = Date.now();
    if (!this.sdk || !this.chatId || !this.threadActive || !this.socketUp) return;
    if (now - this.lastSneakPeekAt < SNEAK_PEEK_INTERVAL_MS) return;
    this.lastSneakPeekAt = now;
    this.sdk.setSneakPeek({ chatId: this.chatId, sneakPeekText: text.slice(0, 300) });
  }

  markSeen() {
    if (!this.sdk || !this.chatId || !this.lastAgentEventAt || !this.socketUp) return;
    const seenUpTo = this.lastAgentEventAt;
    this.lastAgentEventAt = "";
    this.sdk.markEventsAsSeen({ chatId: this.chatId, seenUpTo }).catch(() => undefined);
  }

  destroy() {
    this.destroyed = true;
    this.teardown();
  }

  /* -------------------------------- Internals ----------------------------- */

  private ensureSdk(): Promise<Sdk> {
    if (this.destroyed) return Promise.reject(new LiveAgentError("CANCELLED"));
    if (this.sdk) return Promise.resolve(this.sdk);
    if (!this.sdkPromise) {
      const generation = this.generation;
      this.sdkPromise = import("@livechat/customer-sdk").then((mod) => {
        if (this.destroyed || generation !== this.generation) throw new LiveAgentError("CANCELLED");
        const sdk = mod.init({
          ...this.config,
          page: { url: window.location.href, title: document.title },
          referrer: document.referrer,
        });
        this.sdk = sdk;
        this.bind(sdk, generation);
        return sdk;
      });
      this.sdkPromise.catch(() => {
        if (generation === this.generation) this.sdkPromise = null;
      });
    }
    return this.sdkPromise;
  }

  private waitConnected(): Promise<void> {
    if (this.socketUp) return Promise.resolve();
    return new Promise<void>((resolve, reject) => {
      const waiter = {
        resolve: () => {
          window.clearTimeout(timer);
          resolve();
        },
        reject: (err: Error) => {
          window.clearTimeout(timer);
          reject(err);
        },
      };
      const timer = window.setTimeout(() => {
        this.waiters = this.waiters.filter((w) => w !== waiter);
        reject(new LiveAgentError("TIMEOUT"));
      }, CONNECT_TIMEOUT_MS);
      this.waiters.push(waiter);
    });
  }

  private settleWaiters(err?: Error) {
    const waiters = this.waiters;
    this.waiters = [];
    for (const w of waiters) {
      if (err) w.reject(err);
      else w.resolve();
    }
  }

  private bind(sdk: Sdk, generation: number) {
    const on = <T>(name: string, fn: (payload: T) => void) =>
      sdk.on(name, (payload: unknown) => {
        if (generation === this.generation) fn(payload as T);
      });

    on<{ customer: { id: string }; availability: string }>("connected", (p) => {
      this.customerId = p.customer.id;
      this.online = p.availability === "online";
      this.socketUp = true;
      this.settleWaiters();
      // After a reconnect, fetch anything the agent sent while we were away.
      if (this.chatId && this.isLive()) void this.sync();
    });

    on<{ availability: string }>("availability_updated", (p) => {
      this.online = p.availability === "online";
    });

    on<string>("customer_id", (id) => {
      this.customerId = id;
    });

    on<{ chat: Chat }>("incoming_chat", (p) => {
      // While start()/restore() is running, its own response adopts the chat.
      if (!this.busy) this.adopt(p.chat);
    });

    on<{ chatId: string; event: LcEvent }>("incoming_event", (p) => {
      if (this.chatId && p.chatId === this.chatId) this.processEvent(p.event);
    });

    on<{ chatId: string; user: ChatUser }>("user_added_to_chat", (p) => {
      if (p.chatId !== this.chatId || p.user.type !== "agent") return;
      const name = this.rememberAgent(p.user.id, p.user.name);
      if (this.isLive()) this.setStatus("connected", { agentName: name });
    });

    on<{ chatId: string; userId: string }>("user_removed_from_chat", (p) => {
      if (p.chatId === this.chatId) this.agents.delete(p.userId);
    });

    on<{ chatId: string; queue?: { position: number } }>("chat_transferred", (p) => {
      if (p.chatId === this.chatId && p.queue && this.isLive()) {
        this.setStatus("waiting", { queuePosition: p.queue.position });
      }
    });

    on<{ chatId: string; queue: { position: number } }>("queue_position_updated", (p) => {
      if (p.chatId === this.chatId && this.isLive()) {
        this.setStatus("waiting", { queuePosition: p.queue.position });
      }
    });

    on<{ chatId: string }>("chat_deactivated", (p) => {
      if (p.chatId === this.chatId) this.finish("resolved");
    });

    on<{ chatId: string; typingIndicator: { authorId: string; isTyping: boolean } }>(
      "incoming_typing_indicator",
      (p) => {
        if (p.chatId !== this.chatId || p.typingIndicator.authorId === this.customerId) return;
        this.handlers().onTyping(p.typingIndicator.isTyping);
      }
    );

    on<{ reason: string }>("disconnected", (p) => {
      this.socketUp = false;
      this.handlers().onTyping(false);
      if (p.reason === "inactivity_timeout") {
        // The SDK does not reconnect by itself here. Only do so for a chat in progress.
        if (this.isLive()) sdk.connect();
        else this.teardown();
      } else if (p.reason === "users_limit_reached" || FATAL_REASONS.has(p.reason)) {
        const offline = p.reason === "users_limit_reached";
        if (this.waiters.length > 0 && !this.busy) {
          // connect() is waiting: let it report the outcome (exactly once).
          this.settleWaiters(new LiveAgentError(offline ? "OFFLINE" : "FATAL"));
        } else {
          this.finish(offline ? "offline" : "error");
        }
      }
      // Every other reason is transient: the SDK reconnects on its own.
    });

    on<unknown>("identity_changed", () => {
      // The browser dropped the customer identity, so the previous chat is unreachable.
      if (this.isLive()) this.finish("error");
    });
  }

  private rememberAgent(id: string, name: string): string {
    const clean = sanitizeText(name).slice(0, 60) || DEFAULT_AGENT_NAME;
    this.agents.set(id, clean);
    return clean;
  }

  /** Makes `chat` the current conversation and replays its thread into the UI. */
  private adopt(chat: Chat) {
    this.chatId = chat.id;
    let presentAgent = "";
    for (const user of chat.users) {
      if (user.type !== "agent") continue;
      const name = this.rememberAgent(user.id, user.name);
      if (user.present) presentAgent = name;
    }

    const thread = chat.thread;
    if (!thread || !thread.active) {
      this.finish("resolved");
      return;
    }
    this.threadActive = true;
    for (const event of thread.events) this.processEvent(event);

    if (thread.queue) this.setStatus("waiting", { queuePosition: thread.queue.position });
    else if (presentAgent) this.setStatus("connected", { agentName: presentAgent });
    else this.setStatus("waiting", {});
  }

  private async sync(): Promise<boolean> {
    const sdk = this.sdk;
    const generation = this.generation;
    if (!sdk) return false;
    try {
      let chatId = this.chatId;
      if (!chatId) {
        const { chatsSummary } = await sdk.listChats({ limit: 1 });
        chatId = chatsSummary[0]?.id || "";
      }
      if (!chatId) return false;
      const chat = (await sdk.getChat({ chatId })) as Chat;
      if (generation !== this.generation) return false;
      this.adopt(chat);
      return true;
    } catch {
      return false;
    }
  }

  /** Turns a LiveChat event into a chat bubble exactly once. */
  private processEvent(event: LcEvent | null) {
    if (!event || this.seenEvents.has(event.id)) return;
    this.seenEvents.add(event.id);
    if (event.customId?.startsWith(CONTEXT_PREFIX)) return;

    if (event.authorId === this.customerId) {
      // Already rendered optimistically, unless it came from another tab.
      if (event.customId && this.sentCustomIds.has(event.customId)) return;
      if (event.type === "message") {
        const text = sanitizeText(event.text, { multiline: true }).slice(0, MAX_INCOMING_CHARS);
        if (text) this.handlers().onMessage({ key: event.id, from: "user", text });
      }
      return;
    }

    const agentName = this.agents.get(event.authorId) || DEFAULT_AGENT_NAME;
    let text = "";
    let link: LiveMessage["link"];
    if (event.type === "message") {
      text = event.text;
    } else if (event.type === "rich_message") {
      text = event.elements
        .flatMap((el) => [el.title, el.subtitle])
        .filter(Boolean)
        .join("\n");
    } else if (event.type === "file") {
      const label = sanitizeText(event.name).slice(0, 80) || "attachment";
      text = "Sent a file:";
      if (/^https:\/\//i.test(event.url)) link = { href: event.url, label };
      else text = `Sent a file: ${label}`;
    } else {
      return; // system messages, forms and custom events are not shown
    }

    text = sanitizeText(text, { multiline: true }).slice(0, MAX_INCOMING_CHARS);
    if (!text) return;
    this.lastAgentEventAt = event.createdAt;
    this.handlers().onMessage({ key: event.id, from: "agent", text, agentName, link });
  }

  private setStatus(status: LiveStatus, detail: LiveDetail) {
    this.status = status;
    flag.set(status === "waiting" || status === "connected");
    this.handlers().onStatus(status, detail);
  }

  private finish(status: LiveStatus) {
    this.handlers().onTyping(false);
    this.setStatus(status, {});
    this.teardown();
  }

  /** Drops the connection and all per-conversation state. */
  private teardown() {
    this.generation++;
    const sdk = this.sdk;
    this.sdk = null;
    this.sdkPromise = null;
    this.online = false;
    this.socketUp = false;
    this.customerId = "";
    this.chatId = "";
    this.threadActive = false;
    this.busy = false;
    this.agents.clear();
    this.seenEvents.clear();
    this.sentCustomIds.clear();
    this.lastAgentEventAt = "";
    if (this.status === "waiting" || this.status === "connected") this.status = "idle";
    this.settleWaiters(new LiveAgentError("CANCELLED"));
    try {
      sdk?.destroy();
    } catch {
      /* already destroyed by the SDK itself */
    }
  }
}
