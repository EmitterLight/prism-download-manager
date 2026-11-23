import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { type Catalog } from '../src/shared/i18n';
import en from '../src/locales/en.json';
import ru from '../src/locales/ru.json';

const SRC = fileURLToPath(new URL('../src', import.meta.url));

/** Every `t()`/`tk()` literal and every `data-i18n*` value in the extension's own code. */
function sources(dir = SRC) {
  const out: Array<{ file: string; code: string }> = [];
  for (const name of readdirSync(dir)) {
    const p = `${dir}/${name}`;
    if (statSync(p).isDirectory()) out.push(...sources(p));
    else if (name.endsWith('.ts') || name.endsWith('.html')) out.push({ file: name, code: readFileSync(p, 'utf8') });
  }
  return out;
}

/** Literal keys passed to `t()` or `tk()`, plus the text of their vars argument. */
function callKeys(code: string): Array<{ key: string; vars?: string }> {
  const call = /\b(?:t|tk)\(\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`((?:\\.|[^`\\$])*)`)\s*(,([^)]*))?\)/g;
  const out: Array<{ key: string; vars?: string }> = [];
  for (const m of code.matchAll(call)) {
    const raw = m[1] ?? m[2] ?? m[3] ?? '';
    const key = m[1] !== undefined ? (JSON.parse(`"${raw}"`) as string) : raw.replace(/\\(.)/g, '$1');
    out.push({ key, vars: m[5]?.trim() });
  }
  return out;
}

/** `data-i18n`, `data-i18n-title`, `data-i18n-aria` values in an HTML file. */
function attrKeys(code: string): string[] {
  return [...code.matchAll(/\bdata-i18n(?:-title|-aria)?="((?:\\.|[^"\\])*)"/g)].map(
    (m) => JSON.parse(`"${m[1]}"`) as string,
  );
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
// A JSON import has a literal type; the catalogs are read as `Catalog`.
const EN = en as Catalog;
const RU = ru as Catalog;
const CATALOGS: Record<string, Catalog> = { en: EN, ru: RU };

describe('catalog key coverage', () => {
  it('the scan finds keys in code and in HTML', () => {
    expect(callKeys(`t("Download")`).map((c) => c.key)).toEqual(['Download']);
    expect(callKeys("tk('Prism — {status}')").map((c) => c.key)).toEqual(['Prism — {status}']);
    expect(callKeys('t(`Bypass key`)').map((c) => c.key)).toEqual(['Bypass key']);
    expect(attrKeys('<label data-i18n="Save" data-i18n-title="Save now">')).toEqual(['Save', 'Save now']);
  });

  it('the code actually uses catalog keys (so the scan is not vacuous)', () => {
    const keys = sources().flatMap(({ code }) => [...callKeys(code).map((c) => c.key), ...attrKeys(code)]);
    expect(keys.length, 'no t()/tk() call or data-i18n attribute found in extension/src').toBeGreaterThan(0);
  });

  it('every key the code uses is in the Russian catalog', () => {
    const missing: string[] = [];
    for (const { code } of sources()) {
      for (const key of [...callKeys(code).map((c) => c.key), ...attrKeys(code)]) {
        if (!RU[key]) missing.push(key);
      }
    }
    expect(missing, `Keys missing from ru.json: ${missing.join(', ')}`).toEqual([]);
  });

  it('every translated value has the same placeholders and backticks as its key', () => {
    const bad: string[] = [];
    for (const [key, entry] of Object.entries(RU)) {
      const want = placeholders(key).join();
      const forms = typeof entry === 'string' ? [entry] : Object.values(entry);
      for (const value of forms) {
        if (placeholders(value).join() !== want) bad.push(`${key} → ${value}`);
        const count = (s: string) => (s.match(/`/g) ?? []).length;
        if (count(value) !== count(key)) bad.push(`${key} → ${value} (backticks)`);
      }
    }
    expect(bad, `Placeholder/backtick drift: ${bad.join('; ')}`).toEqual([]);
  });

  it('every plural entry has the forms t() needs, and is called with count', () => {
    const calls = sources().flatMap(({ code }) => callKeys(code));
    const bad: string[] = [];
    for (const [code, catalog] of Object.entries(CATALOGS)) {
      for (const [key, entry] of Object.entries(catalog)) {
        if (typeof entry === 'string') continue;
        if (!entry.one || !entry.other) bad.push(`${code}: ${key} lacks one/other`);
        const used = calls.filter((c) => c.key === key);
        if (used.length && used.some((c) => !c.vars)) bad.push(`${code}: ${key} called without vars`);
        if (used.length && used.some((c) => c.vars && !c.vars.includes('count'))) bad.push(`${code}: ${key} called without count`);
      }
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });
});
