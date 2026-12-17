/**
 * LiveChat (by Text) configuration and pure helpers for the Fixy → human agent handoff.
 *
 * Everything here is safe for the browser. The Customer SDK only needs the
 * organization ID and the client ID of a "Web app (frontend)" application.
 * Both are public identifiers (the standard LiveChat widget exposes them too).
 * No agent, admin or personal access token is ever used by this site.
 */

import { sanitizeText } from "./validation";

export type LiveChatConfig = {
  organizationId: string;
  clientId: string;
  groupId?: number;
  region?: "dal" | "fra";
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CLIENT_ID_RE = /^[A-Za-z0-9_-]{8,128}$/;

/** Returns the LiveChat configuration, or null when live agent support is not set up. */
export function getLiveChatConfig(): LiveChatConfig | null {
  // Must be referenced literally so Next.js can inline them at build time.
  const organizationId = (process.env.NEXT_PUBLIC_LIVECHAT_ORGANIZATION_ID || "").trim();
  const clientId = (process.env.NEXT_PUBLIC_LIVECHAT_CLIENT_ID || "").trim();
  const group = (process.env.NEXT_PUBLIC_LIVECHAT_GROUP_ID || "").trim();
  const region = (process.env.NEXT_PUBLIC_LIVECHAT_REGION || "").trim().toLowerCase();

  if (!UUID_RE.test(organizationId) || !CLIENT_ID_RE.test(clientId)) return null;

  const config: LiveChatConfig = { organizationId: organizationId.toLowerCase(), clientId };
  if (/^\d{1,9}$/.test(group)) config.groupId = Number(group);
  if (region === "dal" || region === "fra") config.region = region;
  return config;
}

/* ------------------------------ Human request ----------------------------- */

export const AGENT_CHIP = "Talk to a live agent";
export const SKIP_CHIP = "Skip";
export const CANCEL_CHIP = "Cancel";

const HUMAN_RE =
  /\b(live (agent|chat|person|support|help|technician)|human|real (person|agent|human)|agent|technician|representative|operator|(talk|speak|chat|connect)( me)? (to|with) (a |an |some)?(person|someone|somebody|human|agent|technician|representative|expert|support))\b/i;

/** True when the visitor is clearly asking for a person rather than a guide. */
export function wantsHuman(message: string): boolean {
  return HUMAN_RE.test(message.replace(/[’]/g, "'"));
}

/* ----------------------------- Customer context --------------------------- */

export type IntakeField = "brand" | "model" | "os" | "issue";

export type CustomerContext = Record<IntakeField, string>;

export const INTAKE_ORDER: IntakeField[] = ["brand", "model", "os", "issue"];

export const INTAKE_LIMITS: Record<IntakeField, number> = { brand: 40, model: 60, os: 40, issue: 300 };

export const INTAKE_QUESTIONS: Record<IntakeField, { text: string; suggestions: string[] }> = {
  brand: {
    text: "What brand is your printer?",
    suggestions: [SKIP_CHIP, CANCEL_CHIP],
  },
  model: {
    text: "What is the printer model? It's usually printed on the front or top of the device.",
    suggestions: [SKIP_CHIP, CANCEL_CHIP],
  },
  os: {
    text: "Which device or operating system are you printing from?",
    suggestions: ["Windows", "macOS", "ChromeOS", "iPhone or iPad", "Android", SKIP_CHIP],
  },
  issue: {
    text: "Briefly, what problem are you having with the printer?",
    suggestions: [SKIP_CHIP, CANCEL_CHIP],
  },
};

const BRANDS: [RegExp, string][] = [
  [/\b(hp|hewlett[- ]?packard)\b/i, "HP"],
  [/\bcanon\b/i, "Canon"],
  [/\bepson\b/i, "Epson"],
  [/\bbrother\b/i, "Brother"],
  [/\blexmark\b/i, "Lexmark"],
  [/\bxerox\b/i, "Xerox"],
  [/\bsamsung\b/i, "Samsung"],
  [/\bkyocera\b/i, "Kyocera"],
  [/\bricoh\b/i, "Ricoh"],
  [/\bkonica\b/i, "Konica Minolta"],
  [/\bpantum\b/i, "Pantum"],
  [/\bdell\b/i, "Dell"],
];

const SYSTEMS: [RegExp, string][] = [
  [/\bwindows\s?(11|10|8\.1|8|7)\b/i, "Windows $1"],
  [/\b(windows|win(10|11)|pc)\b/i, "Windows"],
  [/\b(mac ?os|macbook|imac|mac)\b/i, "macOS"],
  [/\b(chromebook|chrome ?os)\b/i, "ChromeOS"],
  [/\b(iphone|ipad|ios)\b/i, "iPhone or iPad"],
  [/\bandroid\b/i, "Android"],
  [/\b(linux|ubuntu)\b/i, "Linux"],
];

function detect(table: [RegExp, string][], text: string): string {
  for (const [re, label] of table) {
    const match = re.exec(text);
    if (match) return label.replace("$1", match[1] || "").trim();
  }
  return "";
}

/** Pull whatever the visitor already told Fixy, so they are not asked twice. */
export function detectContext(userMessages: string[]): CustomerContext {
  const all = userMessages.join(" \n ");
  const issue = userMessages.filter((m) => !wantsHuman(m) && m !== AGENT_CHIP && m.length > 3).slice(-3).join(" / ");
  return {
    brand: detect(BRANDS, all),
    model: "",
    os: detect(SYSTEMS, all),
    issue: issue.slice(0, INTAKE_LIMITS.issue),
  };
}

export function cleanAnswer(field: IntakeField, value: string): string {
  return sanitizeText(value).slice(0, INTAKE_LIMITS[field]);
}

/* --------------------------------- Handoff -------------------------------- */

export type TranscriptLine = { from: "Customer" | "Fixy"; text: string };

const NOT_PROVIDED = "Not provided";
const MAX_TRANSCRIPT_LINES = 14;
const MAX_LINE = 220;
const MAX_HANDOFF_CHARS = 3_500;

/** Session fields are shown to the agent in the customer details panel. */
export function toSessionFields(ctx: CustomerContext, page: string): Record<string, string> {
  return {
    printer_brand: ctx.brand || NOT_PROVIDED,
    printer_model: ctx.model || NOT_PROVIDED,
    operating_system: ctx.os || NOT_PROVIDED,
    reported_issue: (ctx.issue || NOT_PROVIDED).slice(0, 200),
    handoff_source: "Fixy chatbot",
    handoff_page: page.slice(0, 200),
  };
}

/** The first message the agent sees: collected answers plus the Fixy conversation so far. */
export function buildHandoffMessage(ctx: CustomerContext, transcript: TranscriptLine[]): string {
  const head = [
    "[Fixy handoff] The customer asked for a live agent.",
    `Printer brand: ${ctx.brand || NOT_PROVIDED}`,
    `Printer model: ${ctx.model || NOT_PROVIDED}`,
    `Operating system: ${ctx.os || NOT_PROVIDED}`,
    `Issue: ${ctx.issue || NOT_PROVIDED}`,
  ];
  const lines = transcript.slice(-MAX_TRANSCRIPT_LINES).map((l) => {
    const text = sanitizeText(l.text);
    return `${l.from}: ${text.length > MAX_LINE ? `${text.slice(0, MAX_LINE)}…` : text}`;
  });
  const body = lines.length ? ["", "Conversation with Fixy so far:", ...lines] : [];
  return [...head, ...body].join("\n").slice(0, MAX_HANDOFF_CHARS);
}
