export type Theme = "auto" | "light" | "dark";

export const THEMES: readonly Theme[] = ["auto", "light", "dark"];

const STORAGE_KEY = "theme-preference";
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

function load(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be blocked; follow the system theme.
  }
  return "auto";
}

class ThemeStore {
  preference = $state<Theme>(load());

  constructor() {
    this.apply();
    // In auto mode, follow the system theme as it changes.
    prefersDark.addEventListener("change", () => this.apply());
  }

  set(theme: Theme) {
    this.preference = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The choice still applies for this visit.
    }

    // Only animate manual switches, not the initial paint or system changes.
    const root = document.documentElement;
    root.classList.add("theme-transition");
    this.apply();
    setTimeout(() => root.classList.remove("theme-transition"), 350);
  }

  /** Mirrors the inline script in index.html, which sets the class before first paint. */
  private apply() {
    const dark = this.preference === "dark" || (this.preference === "auto" && prefersDark.matches);
    document.documentElement.classList.toggle("dark", dark);
  }
}

export const theme = new ThemeStore();
