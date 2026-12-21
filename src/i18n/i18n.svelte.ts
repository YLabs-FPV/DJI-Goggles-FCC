import en from "./locales/en.json";
import es from "./locales/es.json";
import uk from "./locales/uk.json";

export const languages = {
  en: "English",
  es: "Español",
  uk: "Українська",
} as const;

export type Language = keyof typeof languages;

export const defaultLang: Language = "en";

type Messages = typeof en;

// Typing every locale as Messages makes a missing or misspelled key a compile error.
const ui: Record<Language, Messages> = { en, es, uk };

type Join<P extends string, K extends string> = P extends "" ? K : `${P}.${K}`;

type Leaves<T, Leaf, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends Leaf
    ? Join<P, K>
    : T[K] extends readonly unknown[]
      ? never
      : T[K] extends object
        ? Leaves<T[K], Leaf, Join<P, K>>
        : never;
}[keyof T & string];

/** Dot-separated path to a string message, e.g. "connect.title". */
export type MessageKey = Leaves<Messages, string>;
/** Dot-separated path to a list of strings, e.g. "prepare.instructions". */
export type ListKey = Leaves<Messages, string[]>;

const STORAGE_KEY = "preferred-language";

function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && value in languages;
}

/** Saved choice first, then the browser's language preferences in order, then English. */
export function detectLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage can be blocked; fall through to browser detection.
  }

  for (const tag of navigator.languages ?? [navigator.language]) {
    const primary = tag.toLowerCase().split("-")[0];
    if (isLanguage(primary)) return primary;
  }
  return defaultLang;
}

class I18n {
  lang = $state<Language>(detectLanguage());

  set(lang: Language) {
    this.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The choice still applies for this visit.
    }
  }
}

export const i18n = new I18n();

function lookup(lang: Language, key: string): unknown {
  return key.split(".").reduce<any>((node, part) => node?.[part], ui[lang]);
}

/** Translates a key in the current language, falling back to English. Reactive in templates. */
export function t(key: MessageKey, params?: Record<string, string | number>): string {
  const value = lookup(i18n.lang, key) ?? lookup(defaultLang, key);
  const text = typeof value === "string" ? value : key;
  return params ? text.replace(/\{(\w+)\}/g, (match, name) => String(params[name] ?? match)) : text;
}

export function list(key: ListKey): readonly string[] {
  const value = lookup(i18n.lang, key) ?? lookup(defaultLang, key);
  return Array.isArray(value) ? value : [];
}
