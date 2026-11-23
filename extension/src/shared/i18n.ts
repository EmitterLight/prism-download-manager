/**
 * UI translations for the extension. The keys are the English texts themselves, so `t()` falls back
 * to English for anything a language does not have. Catalogs live in `src/locales/<code>.json`:
 *
 *   "Options": "Параметры"
 *   "Sent {count} items to Prism": { "one": "…", "few": "…", "many": "…", "other": "…" }
 *
 * Adding a language is one file plus one line in `CATALOGS` — nothing else changes. Plural entries
 * are picked with `Intl.PluralRules` by the `count` variable.
 *
 * The language is the browser's own UI language: the extension has no language setting.
 * `chrome.i18n` cannot pick a plural form and is not available to a Firefox content script, so this
 * catalog is the source of truth; `_locales/<code>/messages.json` only feeds the manifest
 * name/description. `test/i18n.keys.test.ts` checks that every key the code uses is in every
 * catalog, `test/i18n.quality.test.ts` that no value is a copy of its English key.
 */
import en from '../locales/en.json';
import ru from '../locales/ru.json';

export type PluralEntry = Partial<Record<Intl.LDMLPluralRule, string>>;
export type Catalog = Record<string, string | PluralEntry>;

export const CATALOGS: Record<string, Catalog> = { en, ru };

/** The fallback catalog: `CATALOGS.en` would be `Catalog | undefined` under `noUncheckedIndexedAccess`. */
const EN: Catalog = en;

let current = 'en';
let plurals = new Intl.PluralRules('en');

/** The browser's UI language, read at call time so a content script without `chrome.i18n` still resolves. */
export function uiLanguage(): string {
  const g = globalThis as {
    chrome?: { i18n?: { getUILanguage?: () => string } };
    navigator?: { language?: string };
  };
  return g.chrome?.i18n?.getUILanguage?.() ?? g.navigator?.language ?? 'en';
}

/** Catalog code for a language (`ru-RU` → `ru`); an unknown code falls back to `en`. */
export function resolveLanguage(preferred: readonly string[] = [uiLanguage()]): string {
  for (const p of preferred) {
    const code = p.toLowerCase().split(/[-_]/)[0] ?? '';
    if (CATALOGS[code]) return code;
  }
  return 'en';
}

/** Switches the catalog; returns the language now in use. */
export function setLanguage(code: string): string {
  const lang = resolveLanguage([code]);
  if (lang !== current) {
    current = lang;
    plurals = new Intl.PluralRules(lang);
  }
  return lang;
}

export function getLanguage(): string {
  return current;
}

type Vars = Record<string, string | number>;

function lookup(key: string, vars?: Vars): string {
  const entry = CATALOGS[current]?.[key] ?? EN[key] ?? key;
  if (typeof entry === 'string') return entry;
  const n = Number(vars?.count ?? 0);
  const form = entry[plurals.select(n)] ?? entry.other;
  // A language without this plural entry falls back to the English forms.
  return form ?? (EN[key] as PluralEntry | undefined)?.[n === 1 ? 'one' : 'other'] ?? key;
}

/** The text for `key` in the current language, with `{name}` placeholders filled in. */
export function t(key: string, vars?: Vars): string {
  const text = lookup(key, vars);
  return vars ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : text;
}

/** Marks a text for translation where it is defined (module-level tables); show it with `t()`. */
export const tk = (key: string): string => key;

/** The browser UI language only, so a page's `lang` and its `document.title` come from the catalog. */
function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** A catalog value written with backticks (`example.com`) renders those segments as `<code>`. */
function asHtml(text: string): string {
  return text.split('`').map((part, i) => (i % 2 ? `<code>${esc(part)}</code>` : esc(part))).join('');
}

/** Fills a static page from the catalog: `[data-i18n]` text, `[data-i18n-title]`, `[data-i18n-aria]`. */
export function localize(root: Document | Element): void {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    el.innerHTML = asHtml(t(el.getAttribute('data-i18n') ?? ''));
  }
  for (const el of root.querySelectorAll('[data-i18n-title]')) {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title') ?? ''));
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria') ?? ''));
  }
}
