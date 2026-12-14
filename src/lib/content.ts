import {
  Download,
  FileText,
  Layers,
  ListChecks,
  MousePointerClick,
  Palette,
  Printer,
  ScanLine,
  ClipboardList,
  LaptopMinimalCheck,
  Wifi,
  WifiOff,
  Wrench,
  BookOpen,
  SearchX,
  type LucideIcon,
} from "lucide-react";
import type { IssueType } from "./validation";

/* -------------------------------- Services -------------------------------- */

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  issue: IssueType;
  /** id of a related troubleshooting guide in `issues`, if any */
  guide?: string;
  /** dedicated route for learning more about this service */
  href?: string;
};

export const services: Service[] = [
  {
    title: "Printer Installation",
    description:
      "Guidance for unboxing, connecting and configuring a new printer so it is ready for its first print.",
    icon: Printer,
    issue: "Printer Setup",
    href: "/printer-setup",
  },
  {
    title: "Wireless Printer Setup",
    description:
      "Help understanding wireless connectivity, joining your printer to a network and keeping it connected.",
    icon: Wifi,
    issue: "Wi-Fi Connectivity",
    guide: "wifi",
    href: "/troubleshooting/wifi-connectivity",
  },
  {
    title: "Printer Offline Issues",
    description:
      "Troubleshooting guidance for the common causes of an offline status on your computer or phone.",
    icon: WifiOff,
    issue: "Printer Offline",
    guide: "offline",
    href: "/troubleshooting/printer-offline",
  },
  {
    title: "Driver Installation",
    description:
      "Assistance understanding printer drivers, operating system compatibility and clean reinstallation.",
    icon: Download,
    issue: "Driver Installation",
    guide: "driver",
    href: "/troubleshooting/driver-errors",
  },
  {
    title: "Printing Problems",
    description:
      "Guidance for stuck print jobs, error messages and documents that never reach the printer.",
    icon: FileText,
    issue: "Printer Not Printing",
    guide: "not-printing",
    href: "/troubleshooting/printer-not-printing",
  },
  {
    title: "Scanner Configuration",
    description:
      "Help with scanner setup, scan-to-computer options and multifunction device configuration.",
    icon: ScanLine,
    issue: "Scanner Issues",
    guide: "scanner",
    href: "/troubleshooting/scanner-issues",
  },
  {
    title: "Print Quality Issues",
    description:
      "Guidance for faded pages, streaks, smudges, missing colours and misaligned output.",
    icon: Palette,
    issue: "Print Quality",
    guide: "quality",
    href: "/troubleshooting/print-quality",
  },
  {
    title: "General Printer Troubleshooting",
    description:
      "Assistance with everyday printer problems that don't fit neatly into a single category.",
    icon: Wrench,
    issue: "Other",
    href: "/troubleshooting",
  },
];

/* ----------------------------- Common problems ---------------------------- */

export type CommonIssue = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  intro: string;
  icon: LucideIcon;
  issue: IssueType;
  illustration: PrinterCategory["key"];
  image: string;
  imageAlt: string;
  related: string[];
  causes: string[];
  steps: string[];
  note?: string;
};

export const issues: CommonIssue[] = [
  {
    id: "offline",
    slug: "printer-offline",
    title: "Printer Showing Offline",
    summary: "Your computer lists the printer as offline even though it is switched on.",
    intro:
      "An offline status happens when your computer or phone cannot reach the printer over Wi-Fi, network, or USB. Follow these checks to restore communication.",
    icon: WifiOff,
    issue: "Printer Offline",
    illustration: "network",
    image: "/images/printers/network-printer.jpg",
    imageAlt: "Unbranded networked office printer connected to a local switch on a modern dark-slate workstation",
    related: ["wifi-connectivity", "printer-not-detected", "printer-not-printing"],
    causes: [
      "The printer and computer are no longer on the same network.",
      "The printer went into sleep mode or lost power briefly.",
      "A stuck job in the print queue is blocking communication.",
      "The printer's network address changed after a router restart.",
      "The \"Use Printer Offline\" option is enabled on the computer.",
    ],
    steps: [
      "Check that the printer is powered on, shows no error on its display and has paper loaded.",
      "Restart the printer, then restart your computer. Wait for both to fully start up.",
      "Confirm the printer and computer are connected to the same Wi-Fi network or cable.",
      "Open the print queue on your computer and cancel any stuck or paused jobs.",
      "In your printer settings, make sure \"Use Printer Offline\" or \"Pause Printing\" is turned off.",
      "If it is still offline, remove the printer from your computer and add it again.",
    ],
    note: "If the printer recently moved to a new router or network, it will usually need to be reconnected to that network first.",
  },
  {
    id: "not-printing",
    slug: "printer-not-printing",
    title: "Printer Not Printing",
    summary: "You send a document but nothing comes out, or the job seems to disappear.",
    intro:
      "When print jobs sit in the queue or vanish without printing, the cause is usually a stalled queue, an incorrect default printer, or a device warning.",
    icon: FileText,
    issue: "Printer Not Printing",
    illustration: "home",
    image: "/images/printers/home-printer.jpg",
    imageAlt: "Compact unbranded desktop printer with fresh paper loaded in the rear feed tray",
    related: ["printer-offline", "paper-feed", "driver-errors"],
    causes: [
      "A paused or stuck job is holding up the print queue.",
      "The document was sent to a different printer than intended.",
      "Paper, ink or toner is empty, or a paper jam is detected.",
      "The printer is offline or not connected.",
      "A driver problem prevents the job from being processed.",
    ],
    steps: [
      "Look at the printer display or lights for an error message, paper jam or low supplies warning.",
      "On your computer, check that the correct printer is selected in the print dialog.",
      "Open the print queue, cancel all pending jobs, then try printing a single page again.",
      "Turn the printer off, wait 30 seconds, and turn it back on.",
      "Try printing a test page from the printer's own menu to check whether the printer itself works.",
      "If the test page prints but documents do not, reinstalling the printer software may help.",
    ],
  },
  {
    id: "wifi",
    slug: "wifi-connectivity",
    title: "Printer Not Connecting to Wi-Fi",
    summary: "The printer can't join your wireless network or keeps dropping the connection.",
    intro:
      "Wireless printers depend on a steady connection to your router. Signal distance, password typos, or 2.4 GHz vs 5 GHz network settings often prevent a successful connection.",
    icon: Wifi,
    issue: "Wi-Fi Connectivity",
    illustration: "wireless",
    image: "/images/printers/wireless-printer.jpg",
    imageAlt: "Unbranded wireless printer beside a clean laptop and tablet on a modern desk",
    related: ["printer-offline", "printer-not-detected", "driver-errors"],
    causes: [
      "The Wi-Fi password was entered incorrectly.",
      "The printer is too far from the router or blocked by walls.",
      "The router uses a 5 GHz-only network that the printer does not support.",
      "The router's settings or name changed since the printer was set up.",
      "Too many devices, or a router security setting, is blocking new connections.",
    ],
    steps: [
      "Move the printer closer to the router for setup, if possible.",
      "Restart the router, then restart the printer.",
      "Use the printer's control panel or setup utility to run its wireless setup and choose your network.",
      "Re-enter your Wi-Fi password carefully. Passwords are case-sensitive.",
      "If your router broadcasts separate 2.4 GHz and 5 GHz networks, try connecting to the 2.4 GHz network.",
      "Print a network configuration or wireless test report from the printer to see the connection status.",
    ],
    note: "Router settings vary between providers. If you are unsure about changing router settings, ask your network administrator or internet provider.",
  },
  {
    id: "paper",
    slug: "paper-feed",
    title: "Paper Feed Problems",
    summary: "Paper jams, does not feed, or several sheets go through at once.",
    intro:
      "Paper jams and misfeeds can happen when paper is loaded unevenly, damp, or curled, or when small paper fragments remain inside the rollers.",
    icon: Layers,
    issue: "Other",
    illustration: "office",
    image: "/images/printers/paper-tray-closeup.jpg",
    imageAlt: "Close-up of an unbranded printer paper feed tray, alignment guides and precision rollers",
    related: ["printer-not-printing", "print-quality", "scanner-issues"],
    causes: [
      "The paper tray is overfilled or the guides are not adjusted.",
      "Paper is curled, damp, creased or not suitable for the printer.",
      "Small pieces of torn paper are left inside the printer.",
      "Feed rollers are dusty or worn.",
    ],
    steps: [
      "Turn the printer off and unplug it before reaching inside.",
      "Gently remove any jammed paper in the direction the paper normally travels, avoiding tearing it.",
      "Check for small torn pieces near the tray, rear access door and output area.",
      "Remove the paper stack, fan it, square the edges and reload no more than the tray's marked limit.",
      "Slide the paper guides so they touch the stack lightly without bending it.",
      "Use clean, dry paper of a type and weight your printer supports.",
    ],
    note: "Never use sharp tools inside a printer. If a jam cannot be reached easily, consult the printer's manual or request support.",
  },
  {
    id: "driver",
    slug: "driver-errors",
    title: "Driver Installation Errors",
    summary: "Printer software fails to install, or the printer doesn't appear after installing.",
    intro:
      "Printer drivers let your computer translate documents into instructions your printer understands. Version mismatches or partial previous installs can cause setup errors.",
    icon: Download,
    issue: "Driver Installation",
    illustration: "home",
    image: "/images/printers/office-environment.jpg",
    imageAlt: "Unbranded multifunction printer paired with a modern workstation monitor and laptop",
    related: ["printer-not-detected", "printer-not-printing", "scanner-issues"],
    causes: [
      "The driver doesn't match your operating system version or type.",
      "A previous, partly installed driver is conflicting with the new one.",
      "The installer lacks administrator permission.",
      "Security software interrupted the installation.",
    ],
    steps: [
      "Check your operating system version and whether it is 32-bit or 64-bit, or Intel or Apple silicon.",
      "Download the driver only from the printer manufacturer's official support website or your operating system's update service.",
      "Remove any older copies of the printer and its software from your computer before reinstalling.",
      "Restart the computer, then run the installer with administrator rights.",
      "Follow the installer's prompts to connect the printer only when it asks you to.",
      "Many printers also work with the operating system's built-in driver. Try adding the printer from system settings.",
    ],
    note: "Avoid downloading drivers from unofficial third-party websites, as they may contain unwanted software.",
  },
  {
    id: "not-detected",
    slug: "printer-not-detected",
    title: "Printer Not Detected",
    summary: "Your computer or phone can't find the printer when you try to add it.",
    intro:
      "When your device cannot discover a printer during setup or printing, check physical cables, wireless network matching, and local firewall settings.",
    icon: SearchX,
    issue: "Printer Setup",
    illustration: "network",
    image: "/images/printers/wireless-printer.jpg",
    imageAlt: "Unbranded printer and unbranded computer devices arranged on a bright workspace desk",
    related: ["wifi-connectivity", "printer-offline", "driver-errors"],
    causes: [
      "The printer and device are on different networks or Wi-Fi bands.",
      "The USB cable is loose, damaged or connected to an unpowered hub.",
      "Firewall or security settings are blocking printer discovery.",
      "The printer hasn't finished starting up or connecting to the network.",
    ],
    steps: [
      "Make sure the printer is on and its display shows that it's ready.",
      "For USB printers, connect the cable directly to the computer and try another port or cable.",
      "For wireless printers, confirm both devices are on the same network, including guest networks.",
      "Restart the printer, the computer and, if needed, the router.",
      "Try adding the printer manually using its IP address, found on a network configuration report.",
      "Temporarily check whether security software is blocking local network devices.",
    ],
  },
  {
    id: "scanner",
    slug: "scanner-issues",
    title: "Scanner Not Working",
    summary: "Scans fail to start, can't reach the computer, or the scanner isn't found.",
    intro:
      "Even when printing works normally, scanning can fail if full multifunction software is missing, permissions are blocked, or scan-to-computer is turned off.",
    icon: ScanLine,
    issue: "Scanner Issues",
    illustration: "scanner",
    image: "/images/printers/scanner-device.jpg",
    imageAlt: "Unbranded flatbed document scanner with raised lid and illuminated cyan scan bar",
    related: ["driver-errors", "wifi-connectivity", "printer-not-detected"],
    causes: [
      "Scanning software or drivers are missing from the computer.",
      "Scan-to-computer or scan-to-email settings are not configured.",
      "The device is busy, offline or showing an error.",
      "Operating system privacy settings are blocking scanner access.",
    ],
    steps: [
      "Check the device display for errors and make sure the scanner lid is fully closed.",
      "Confirm the multifunction device is connected and shows as ready on your computer.",
      "Try scanning with the operating system's built-in scanning app.",
      "Install the full scanning software package, not only the print driver, if your device needs one.",
      "Restart both the device and your computer, then try scanning a single page.",
      "If scanning to a computer or email, review those settings in the device's setup utility.",
    ],
  },
  {
    id: "quality",
    slug: "print-quality",
    title: "Poor Print Quality",
    summary: "Prints look faded, streaky, blotchy, misaligned or have missing colours.",
    intro:
      "Faded text, horizontal lines, smudges, and colour shifts can usually be resolved by checking supply levels, paper settings, and built-in maintenance tools.",
    icon: Palette,
    issue: "Print Quality",
    illustration: "multifunction",
    image: "/images/printers/multifunction-printer.jpg",
    imageAlt: "Unbranded multifunction printer with touchscreen display and automatic document feeder",
    related: ["paper-feed", "printer-not-printing", "driver-errors"],
    causes: [
      "Ink or toner is low, or a cartridge isn't seated correctly.",
      "Printhead nozzles are clogged after the printer sat unused.",
      "The paper type setting doesn't match the paper loaded.",
      "The print mode is set to draft or economy quality.",
    ],
    steps: [
      "Check ink or toner levels and replace any cartridge that is low or empty.",
      "Remove and reseat the cartridges, making sure any protective tape has been removed.",
      "Run the printer's built-in printhead cleaning or quality maintenance tool from its menu or software.",
      "Run a printhead alignment if lines look jagged or text looks doubled.",
      "Match the paper type in the print settings to the paper loaded, and choose normal or high quality.",
      "Print a quality diagnostic page to see which colour or area is affected.",
    ],
    note: "Run cleaning cycles in moderation, because each one uses some ink.",
  },
];

export function getIssueBySlug(slug: string): CommonIssue | undefined {
  return issues.find((item) => item.slug === slug);
}

export function getRelatedIssues(issue: CommonIssue): CommonIssue[] {
  return issue.related
    .map((slug) => getIssueBySlug(slug))
    .filter((item): item is CommonIssue => Boolean(item));
}

/* ------------------------------ Printer setup ----------------------------- */

export type SetupGuide = {
  id: string;
  title: string;
  summary: string;
  illustration: PrinterCategory["key"];
  image: string;
  imageAlt: string;
  steps: string[];
  tip?: string;
  relatedIssueSlug?: string;
};

export const printerSetupGuides: SetupGuide[] = [
  {
    id: "initial-setup",
    title: "Initial Printer Setup",
    summary:
      "Prepare a new printer out of the box so power, supplies and paper trays are properly configured before connecting to a device.",
    illustration: "home",
    image: "/images/printers/home-printer.jpg",
    imageAlt: "Compact unbranded desktop printer with fresh paper loaded and printed output",
    steps: [
      "Place the printer on a flat, stable surface near a power outlet and within range of your computer or router.",
      "Remove all exterior and interior packing tape, foam inserts and protective cardboard.",
      "Plug the power cable directly into a wall outlet and turn on the printer.",
      "Follow the printer display prompts to select your language, region and date/time.",
      "Install the ink cartridges or toner unit, removing any protective caps or sealing strips.",
      "Fan a stack of plain paper, load it into the input tray and adjust the paper guides lightly against the edges.",
    ],
    tip: "Allow the printer to finish its initial alignment or priming cycle before sending your first print job.",
  },
  {
    id: "wireless-connection",
    title: "Wireless Printer Connection",
    summary:
      "Connect your printer to a home or office Wi-Fi network so laptops, desktops and mobile devices can print without cables.",
    illustration: "wireless",
    image: "/images/printers/wireless-printer.jpg",
    imageAlt: "Unbranded wireless printer connected alongside a laptop and tablet on a modern desk",
    steps: [
      "Confirm your Wi-Fi network name and password (passwords are case-sensitive).",
      "Keep the printer reasonably close to the router during initial wireless setup.",
      "Open the wireless or network setup menu on the printer's control panel.",
      "Select your Wi-Fi network from the list and enter the password carefully.",
      "Wait for the wireless indicator light or display to confirm a steady connection.",
      "Print a wireless network summary page to verify the connection status and assigned IP address.",
    ],
    tip: "If your router broadcasts separate 2.4 GHz and 5 GHz bands and the printer struggles to connect, choose the 2.4 GHz network.",
    relatedIssueSlug: "wifi-connectivity",
  },
  {
    id: "usb-connection",
    title: "USB Printer Connection",
    summary:
      "Set up a direct wired connection between your printer and computer using a USB cable for straightforward single-computer printing.",
    illustration: "home",
    image: "/images/printers/paper-tray-closeup.jpg",
    imageAlt: "Close-up of an unbranded printer paper tray and internal hardware alignment",
    steps: [
      "Check whether your printer uses a standard USB-B to USB-A or USB-C cable.",
      "Wait to plug in the USB cable if your setup software asks you to connect it later in the installation.",
      "Connect the cable directly from the printer to a port on your computer, avoiding unpowered USB hubs.",
      "Wait for your operating system to detect the new device automatically.",
      "Open system printer settings to confirm the printer appears as ready.",
      "Send a single test page to verify communication over the USB connection.",
    ],
    relatedIssueSlug: "printer-not-detected",
  },
  {
    id: "driver-installation",
    title: "Driver Installation",
    summary:
      "Install the software that allows your operating system to communicate properly with all printing and scanning features.",
    illustration: "multifunction",
    image: "/images/printers/multifunction-printer.jpg",
    imageAlt: "Unbranded multifunction printer with touchscreen control panel on a slate desk",
    steps: [
      "Verify your computer's operating system version and architecture before downloading software.",
      "Use your operating system's built-in printer update service or the manufacturer's official support page.",
      "Remove any partial or outdated printer entries from earlier setup attempts.",
      "Run the downloaded installer with administrator permissions and follow the on-screen prompts.",
      "Restart your computer if prompted after installation completes.",
      "Confirm the correct printer appears in your print dialog and is not duplicated.",
    ],
    tip: "Avoid unofficial driver download websites; rely only on official manufacturer pages or built-in operating system updates.",
    relatedIssueSlug: "driver-errors",
  },
  {
    id: "computer-configuration",
    title: "Computer and Printer Configuration",
    summary:
      "Add the printer on your computer, set default preferences, and verify that print jobs reach the queue cleanly.",
    illustration: "office",
    image: "/images/printers/office-environment.jpg",
    imageAlt: "Modern workstation with an unbranded printer, laptop and desktop monitor",
    steps: [
      "Open your computer's Printers & Scanners settings menu.",
      "Select the option to add a printer or scanner and wait for your device to appear.",
      "If it is not listed automatically, add it using the IP address from the printer's configuration report.",
      "Set your preferred printer as the default device if you use it regularly.",
      "Check default paper size (for example Letter or A4) and double-sided print preferences.",
      "Print a test page from system settings to confirm everything is configured correctly.",
    ],
    relatedIssueSlug: "printer-not-printing",
  },
  {
    id: "network-setup",
    title: "Network Printer Setup",
    summary:
      "Configure a shared wired Ethernet or wireless office printer so multiple computers on the same local network can access it.",
    illustration: "network",
    image: "/images/printers/network-printer.jpg",
    imageAlt: "Shared unbranded network printer connected to an Ethernet switch in a modern office",
    steps: [
      "Connect the printer to your router or network switch using an Ethernet cable or Wi-Fi.",
      "Wait for the printer to obtain a local network IP address and print a network status sheet.",
      "Consider assigning a reserved IP address in your router settings so the printer address stays consistent.",
      "Ensure every computer that needs to print is on the same local network (not a separate guest network).",
      "Add the printer on each computer using network discovery or its local IP address.",
      "Test printing from one computer first before adding the printer to additional workstations.",
    ],
    relatedIssueSlug: "printer-offline",
  },
  {
    id: "scanner-setup",
    title: "Scanner Setup",
    summary:
      "Enable scanning on a multifunction printer or standalone scanner so documents save cleanly to your computer.",
    illustration: "scanner",
    image: "/images/printers/scanner-device.jpg",
    imageAlt: "Unbranded flatbed document scanner with glowing cyan scan light bar",
    steps: [
      "Confirm the device is powered on, connected by USB or network, and shows no display errors.",
      "Install the full software package if your multifunction device requires separate scanning drivers.",
      "Test scanning using your operating system's built-in scanning application first.",
      "Check system privacy or firewall settings if the scanning app cannot detect the device.",
      "Configure scan-to-computer or destination folder options inside the device utility if needed.",
      "Place a sample page face down on the scanner glass, close the lid, and run a test scan.",
    ],
    relatedIssueSlug: "scanner-issues",
  },
];

/* ------------------------------ Printer types ----------------------------- */

export type PrinterCategory = {
  key: "home" | "office" | "wireless" | "multifunction" | "network" | "scanner";
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const printerTypes: PrinterCategory[] = [
  {
    key: "home",
    title: "Home Printers",
    description: "Compact everyday printers for documents, school work and occasional photos.",
    image: "/images/printers/home-printer.jpg",
    alt: "Compact, unbranded modern home printer on a light desk with printed output",
  },
  {
    key: "office",
    title: "Office Printers",
    description: "Higher-volume printers with larger trays, built for shared workplace use.",
    image: "/images/printers/office-printer.jpg",
    alt: "Tall, unbranded multi-tray office printer in a modern corporate corridor",
  },
  {
    key: "wireless",
    title: "Wireless Printers",
    description: "Printers that connect over Wi-Fi so phones, tablets and laptops can print.",
    image: "/images/printers/wireless-printer.jpg",
    alt: "Unbranded wireless printer beside a laptop and tablet on a clean desk",
  },
  {
    key: "multifunction",
    title: "Multifunction Printers",
    description: "All-in-one devices that print, scan and copy, often with a document feeder.",
    image: "/images/printers/multifunction-printer.jpg",
    alt: "Unbranded all-in-one multifunction printer with scanner lid and document feeder",
  },
  {
    key: "network",
    title: "Network Printers",
    description: "Printers shared across a wired or wireless network by several computers.",
    image: "/images/printers/network-printer.jpg",
    alt: "Unbranded office printer connected to a network switch on a dark workstation counter",
  },
  {
    key: "scanner",
    title: "Scanning Devices",
    description: "Flatbed and sheet-fed scanners that turn paper documents into digital files.",
    image: "/images/printers/scanner-device.jpg",
    alt: "Unbranded flatbed scanner with raised lid and illuminated cyan scan bar",
  },
];

/* ------------------------------ How it works ------------------------------ */

export const steps = [
  {
    title: "Describe Your Issue",
    description: "Tell us about your printer and the problem you're experiencing.",
    icon: MousePointerClick,
  },
  {
    title: "Submit Your Request",
    description: "Share your contact details and submit your support request.",
    icon: ClipboardList,
  },
  {
    title: "Request Review",
    description:
      "Our support team can review your request and follow up using the contact information you provide.",
    icon: ListChecks,
  },
];

/* ------------------------------ Why choose us ----------------------------- */

export const features = [
  {
    title: "Simple Support Process",
    description: "An easy way to describe and submit technical issues, without long forms or account sign-ups.",
    icon: MousePointerClick,
  },
  {
    title: "Practical Guidance",
    description: "Understand common printer problems through clear, step-by-step information written for everyone.",
    icon: BookOpen,
  },
  {
    title: "User-Friendly Experience",
    description: "Simple navigation and easy-to-use support forms that work on any screen size.",
    icon: LaptopMinimalCheck,
  },
  {
    title: "Multiple Support Topics",
    description: "Explore help for installation, connectivity, printing and scanning in one place.",
    icon: Layers,
  },
];

/* ----------------------------------- FAQ ---------------------------------- */

export const faqs = [
  {
    q: "Why is my printer showing offline?",
    a: "A printer usually shows offline when your computer can't communicate with it. Common reasons include the printer being asleep or switched off, the printer and computer being on different networks, a stuck print job, or a changed network address after a router restart. Restart the printer and computer, make sure they share the same network, clear the print queue and check that \"Use Printer Offline\" is turned off.",
  },
  {
    q: "Why is my printer not printing?",
    a: "Start by checking the printer's display for errors, paper jams or empty ink or toner. Then confirm the right printer is selected when you print, clear any stuck jobs from the print queue and restart the printer. Printing a test page from the printer's own menu helps you find out whether the issue is with the printer or with the computer.",
  },
  {
    q: "How do I connect my printer to Wi-Fi?",
    a: "Most wireless printers have a wireless setup option in their control panel or setup software. Choose your network name, enter your Wi-Fi password carefully and wait for confirmation. Keep the printer reasonably close to the router during setup. If your router has separate 2.4 GHz and 5 GHz networks, many printers connect more reliably to the 2.4 GHz network.",
  },
  {
    q: "How do I install printer drivers?",
    a: "First, check your operating system and version. Download the driver from the printer manufacturer's official support website or let your operating system find it automatically. Remove older copies of the printer first, run the installer with administrator rights and connect the printer when the installer asks. Avoid unofficial driver download sites.",
  },
  {
    q: "Why is my printer not detected by my computer?",
    a: "For USB printers, try a different cable or port and connect directly to the computer. For wireless printers, confirm both devices are on the same network and that the printer has finished starting up. Restarting the printer, computer and router often helps. You can also add the printer manually using the IP address printed on its network configuration page.",
  },
  {
    q: "What should I do if my printer has a paper feed issue?",
    a: "Turn the printer off and gently remove any jammed paper in the direction it normally travels. Check for small torn pieces inside. Reload a smaller stack of clean, dry, flat paper and adjust the guides so they lightly touch the stack. Don't overfill the tray, and avoid using sharp objects inside the printer.",
  },
  {
    q: "Why is my printer producing poor-quality prints?",
    a: "Faded or streaky prints are often caused by low ink or toner, clogged printheads, or a paper type setting that doesn't match the paper loaded. Check supply levels, reseat cartridges, run the built-in cleaning or alignment tool and choose a normal or high quality print mode.",
  },
  {
    q: "Why is my scanner not working or not found by my computer?",
    a: "Even if printing works, scanning may fail if only a basic print driver is installed. Check that the scanner lid is closed and no error shows on the device display, try your operating system's built-in scanning app, and install the full multifunction software package if required. Restarting both the device and your computer or checking privacy permissions can also help.",
  },
  {
    q: "How do I set up a new printer for the first time?",
    a: "Remove all packing tape and protective materials inside and outside the printer, connect power, install the ink or toner cartridges, and load plain paper into the tray. Then connect the printer to your Wi-Fi network or directly by USB cable, add it in your computer's printer settings, and print a test page.",
  },
  {
    q: "Can I submit a request for printer setup assistance?",
    a: "Yes. Use the support request form and choose \"Printer Setup\" as your issue. Include your printer type, the device you want to print from and any steps you have already tried. Our team can review your request and follow up using the contact details you provide.",
  },
  {
    q: "How can I contact support?",
    a: "The easiest way is to submit a support request using the form on this website. Contact details are also listed in the Contact section. The phone number shown on this website is currently a placeholder and is not yet an active support line.",
  },
  {
    q: "How do I submit a technical support request?",
    a: "Select any \"Get Support\" button to open the request form. Enter your name, email address and phone number, choose your printer type and issue, and describe what's happening. After you submit, you'll see a confirmation on screen. Please don't include passwords or payment details in your description.",
  },
];
