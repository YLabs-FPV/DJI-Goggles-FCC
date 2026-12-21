/** All user-facing copy lives here so the UI can be translated without touching components. */
export const messages = {
  app: {
    name: "FCC Unlock",
    github: "GitHub",
    githubUrl: "https://github.com/YarosMallorca/DJI-Goggles-FCC",
    disclaimer:
      "Use at your own risk. Operating outside your region's regulations may be illegal; you are responsible for complying with local laws. Not affiliated with or endorsed by DJI.",
  },
  hero: {
    title: "Extend your FPV range with FCC mode",
    body: "Enable FCC transmit power on compatible DJI systems by writing one marker file to a microSD card. Everything runs locally in your browser.",
  },
  nav: {
    back: "Back",
    continue: "Continue",
    stepOf: (current: number, total: number) => `Step ${current} of ${total}`,
    progress: "Progress",
  },
  steps: {
    prepare: { label: "Prepare" },
    connect: { label: "Connect" },
    apply: { label: "Apply" },
    finish: { label: "Finish" },
  },
  prepare: {
    title: "Prepare your SD card",
    description: "Format the card in your goggles first, so it has the structure they expect.",
    instructions: [
      "Insert a microSD card into your goggles.",
      "Open the settings menu and format the card.",
      "Take the card out and plug it into this computer with a card reader.",
    ],
    compatibleHeading: "Compatible hardware",
    devices: ["Goggles 2", "Goggles Integra", "Goggles 3", "Goggles N3"],
    unsupportedTitle: "Browser not supported",
    unsupportedBody:
      "This tool needs the File System Access API to edit files on your SD card. Open this page in Chrome, Edge, or Opera on a desktop computer.",
  },
  connect: {
    title: "Select your SD card",
    description:
      "Select the root of the card (the drive itself), not a folder inside it. Your browser will ask for permission to edit its files. Nothing leaves your computer.",
    select: "Select SD card",
    change: "Choose a different card",
    selected: "Card selected",
    unnamed: "Unnamed card",
    warningTitle: "This doesn't look like a goggles-formatted card",
    warningBody:
      "Some files the goggles normally create when formatting are missing. Check that you selected the card's root and formatted it in your goggles. You can still continue.",
    missing: {
      dcim: "DCIM folder",
      misc: "MISC folder",
      database: "MISC/dji_finfo.db",
    },
  },
  apply: {
    title: "Apply the change",
    description: "A single marker file is written to, or removed from, the card.",
    enabledState: "FCC mode is enabled on this card",
    disabledState: "FCC mode is not enabled on this card",
    enable: "Enable FCC mode",
    keep: "Keep FCC mode on",
    disableNote:
      "Disabling removes the marker file, but it does not turn FCC mode off in the goggles. You will also need to reset them to factory defaults.",
    disable: "Disable FCC mode",
    working: "Working…",
  },
  finish: {
    enabledTitle: "FCC mode enabled",
    disabledTitle: "FCC mode disabled",
    description: "Eject the card safely from your computer, then insert it back into your goggles.",
    disabledDescription:
      "Eject the card safely from your computer. FCC mode stays on in your goggles until you reset them.",
    resetTitle: "Reset your goggles to disable FCC mode",
    resetBody:
      "The marker file has been removed from the card, but the goggles keep FCC mode on once they have seen it. To turn it off, reset the goggles to factory defaults from their settings menu.",
    startOver: "Start over",
  },
};
