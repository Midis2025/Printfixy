/**
 * Local FAQ + keyword based support assistant.
 * No external AI service: answers come from the entries below.
 */

export type BotReply = {
  text: string;
  steps?: string[];
  /** Show a button that opens the support request form. */
  offerForm?: boolean;
  /** Follow-up quick replies. */
  suggestions?: string[];
};

type Intent = {
  id: string;
  keywords: string[];
  reply: BotReply;
};

export const GREETING =
  "Hi! I'm Fixy, your printer support assistant. Having trouble with your printer? I can help you with setup, connectivity, printing issues and troubleshooting. What can I help you with today?";

export const QUICK_REPLIES = [
  "My printer is offline.",
  "My printer is not printing.",
  "I need Wi-Fi setup help.",
  "I need printer installation guidance.",
  "I'm experiencing print quality issues.",
  "I have another issue.",
];

const FOLLOW_UPS = ["My printer is offline.", "I need Wi-Fi setup help.", "Print quality is poor."];

const intents: Intent[] = [
  {
    id: "offline",
    keywords: ["offline", "off line", "not responding", "unavailable", "disconnected", "paused"],
    reply: {
      text: "An offline status usually means your computer can't reach the printer. Try these steps in order:",
      steps: [
        "Make sure the printer is on and its display shows no errors.",
        "Restart the printer, then restart your computer.",
        "Check that both are on the same Wi-Fi network or cable.",
        "Clear any stuck jobs from the print queue.",
        "Make sure \"Use Printer Offline\" or \"Pause Printing\" is turned off.",
      ],
      offerForm: true,
      suggestions: ["It's still offline.", "I need Wi-Fi setup help."],
    },
  },
  {
    id: "still-offline",
    keywords: ["still offline", "didn't work", "did not work", "still not", "not working still", "no luck"],
    reply: {
      text: "Sorry it's still not working. Removing the printer from your computer and adding it again often helps. If that doesn't fix it, you can submit a support request with a few details and the team can review it.",
      offerForm: true,
    },
  },
  {
    id: "not-printing",
    keywords: ["not printing", "won't print", "wont print", "doesn't print", "doesnt print", "nothing prints", "stuck", "queue", "job", "spooler", "print job"],
    reply: {
      text: "When documents don't print, the cause is often a stuck job or a selection mix-up. Here's what to check:",
      steps: [
        "Look for errors, paper jams or empty ink or toner on the printer.",
        "Confirm the correct printer is selected in the print window.",
        "Open the print queue and cancel all pending jobs.",
        "Turn the printer off for 30 seconds, then on again.",
        "Print a test page from the printer's own menu.",
      ],
      offerForm: true,
      suggestions: ["My printer is offline.", "I have a paper jam."],
    },
  },
  {
    id: "wifi",
    keywords: ["wifi", "wi-fi", "wi fi", "wireless", "network", "router", "connect", "connection", "internet", "ssid", "password"],
    reply: {
      text: "Here's a general approach for connecting a printer to Wi-Fi:",
      steps: [
        "Keep the printer close to the router during setup.",
        "Open the wireless setup option on the printer's control panel or setup app.",
        "Choose your network name and enter the password carefully (it's case-sensitive).",
        "If your router has separate 2.4 GHz and 5 GHz networks, try the 2.4 GHz one.",
        "Print a network configuration report to confirm the connection.",
      ],
      offerForm: true,
      suggestions: ["My printer is not detected.", "My printer is offline."],
    },
  },
  {
    id: "install",
    keywords: ["install", "installation", "setup", "set up", "new printer", "configure", "unbox", "first time"],
    reply: {
      text: "Setting up a new printer generally follows these steps:",
      steps: [
        "Remove all packing tape and protective materials, inside and out.",
        "Connect power, install the ink or toner and load paper.",
        "Follow the on-screen setup on the printer to choose language and connection type.",
        "Connect it to your Wi-Fi network or computer by USB.",
        "Add the printer on your computer or phone, then print a test page.",
      ],
      offerForm: true,
      suggestions: ["I need driver help.", "I need Wi-Fi setup help."],
    },
  },
  {
    id: "driver",
    keywords: ["driver", "drivers", "software", "download", "update", "compatible", "compatibility", "mac", "windows", "macos", "chromebook"],
    reply: {
      text: "For driver issues, these steps are a good place to start:",
      steps: [
        "Check your operating system version first.",
        "Get drivers only from the printer manufacturer's official support site or your system's update service.",
        "Remove older copies of the printer before reinstalling.",
        "Restart, then run the installer with administrator rights.",
        "You can also try adding the printer through system settings, which often uses a built-in driver.",
      ],
      offerForm: true,
    },
  },
  {
    id: "not-detected",
    keywords: ["not detected", "not found", "can't find", "cant find", "cannot find", "doesn't show", "not showing", "detect", "usb", "cable", "not recognized", "not recognised"],
    reply: {
      text: "If your device can't find the printer:",
      steps: [
        "Make sure the printer is on and ready.",
        "For USB, connect directly to the computer and try another cable or port.",
        "For Wi-Fi, confirm both devices are on the same network.",
        "Restart the printer, computer and router.",
        "Try adding the printer manually using the IP address on its network report.",
      ],
      offerForm: true,
    },
  },
  {
    id: "paper",
    keywords: ["jam", "jammed", "paper", "feed", "feeding", "tray", "multiple sheets", "crumpled"],
    reply: {
      text: "For paper jams and feed problems:",
      steps: [
        "Turn the printer off and unplug it before reaching inside.",
        "Gently pull jammed paper out in the direction it normally travels.",
        "Check for small torn pieces inside.",
        "Reload a smaller stack of flat, dry paper and adjust the guides.",
      ],
      offerForm: true,
    },
  },
  {
    id: "quality",
    keywords: ["quality", "faded", "streak", "streaks", "lines", "blurry", "smudge", "smear", "color", "colour", "blank", "ink", "toner", "cartridge", "alignment", "poor"],
    reply: {
      text: "Print quality problems usually come from supplies or settings:",
      steps: [
        "Check ink or toner levels and replace low cartridges.",
        "Reseat the cartridges and make sure protective tape is removed.",
        "Run the printer's built-in cleaning or alignment tool.",
        "Match the paper type setting to the paper loaded.",
        "Choose normal or high quality instead of draft mode.",
      ],
      offerForm: true,
    },
  },
  {
    id: "scanner",
    keywords: ["scan", "scanner", "scanning", "copy", "copier", "fax", "all-in-one", "multifunction"],
    reply: {
      text: "For scanning problems on a scanner or all-in-one device:",
      steps: [
        "Check the device display for errors and close the lid fully.",
        "Try your operating system's built-in scanning app.",
        "Install the full scanning software if your device requires it, not only the print driver.",
        "Restart the device and computer, then scan a single page.",
      ],
      offerForm: true,
    },
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "call", "number", "email", "human", "person", "agent", "technician", "talk", "speak", "real person"],
    reply: {
      text: "I'm an automated assistant, so I can't connect you to a person directly. The best way to reach the support team is to submit a support request. They can review it and follow up using the contact details you provide. Note: the phone number shown on this site is currently a placeholder.",
      offerForm: true,
    },
  },
  {
    id: "cost",
    keywords: ["price", "cost", "fee", "charge", "free", "pay", "payment"],
    reply: {
      text: "The troubleshooting guides on this website are free to read. For questions about any assistance beyond that, please submit a support request and the team can review it with you. Never share payment card details in the chat or the form.",
      offerForm: true,
    },
  },
  {
    id: "other",
    keywords: ["another issue", "other issue", "something else", "different problem"],
    reply: {
      text: "No problem. Tell me a bit about what's happening in a few words, for example \"paper jam\" or \"scanner not working\". Or you can submit a support request right away.",
      offerForm: true,
      suggestions: ["I have a paper jam.", "Scanner not working.", "Print quality is poor."],
    },
  },
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "fixy"],
    reply: {
      text: "Hello! I'm Fixy, your automated printer support assistant. I can share general guidance for common printer problems. What's going on with your printer?",
      suggestions: QUICK_REPLIES.slice(0, 4),
    },
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thx", "cheers", "solved", "fixed", "works now", "that worked"],
    reply: {
      text: "Glad I could help! If anything else comes up, I'm here.",
      suggestions: FOLLOW_UPS,
    },
  },
];

const FALLBACK: BotReply = {
  text: "I'm not sure I understood that. I'm an automated assistant with answers for common printer topics like offline status, Wi-Fi setup, drivers, paper jams, scanning and print quality. Try one of these, or submit a support request for your specific issue.",
  offerForm: true,
  suggestions: FOLLOW_UPS,
};

function normalize(s: string) {
  return ` ${s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s-]/g, " ").replace(/\s+/g, " ").trim()} `;
}

/**
 * Used instead of the "contact" answer when live agent chat (LiveChat) is configured,
 * because Fixy can then hand the conversation over to a person.
 */
const CONTACT_LIVE: BotReply = {
  text: "I'm an automated assistant, but I can connect you with a live support agent right here in this chat. You can also submit a support request and the team can follow up using the contact details you provide. Note: the phone number shown on this site is currently a placeholder.",
  offerForm: true,
};

/** Score each intent by matched keywords; longer phrases weigh more. */
export function getBotReply(message: string, options: { liveAgent?: boolean } = {}): BotReply {
  const text = normalize(message);
  if (text.trim().length === 0) return FALLBACK;

  let best: { intent: Intent; score: number } | null = null;
  for (const intent of intents) {
    let score = 0;
    for (const kw of intent.keywords) {
      const k = normalize(kw);
      if (text.includes(k)) score += k.trim().split(" ").length * 2 + (k.length > 8 ? 1 : 0);
    }
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  if (!best) return FALLBACK;
  if (options.liveAgent && best.intent.id === "contact") return CONTACT_LIVE;
  return best.intent.reply;
}
