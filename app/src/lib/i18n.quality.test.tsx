import { describe, expect, it } from "vitest";
import ru from "../locales/ru.json";

// Разрешено оставлять value === key (собственные имена и технические сокращения).
const EQUAL_ALLOWED = new Set([
  "Prism", "ZIP", "MP4", "MP3", "HTTP", "HTTPS", "FTP", "SFTP",
  "BitTorrent", "HLS", "DASH", "YouTube", "Hugging Face",
  "aria2", "curl", "RSS", "JSON", "URL", "API", "CDN", "VPN",
  "SSH", "TCP", "UDP", "IPv4", "IPv6", "Windows", "macOS", "Linux",
]);

function walk(obj: any, path: string[] = []): Array<[string[], any]> {
  const out: Array<[string[], any]> = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === "object") out.push(...walk(v, [...path, k]));
    else out.push([[...path, k], v]);
  }
  return out;
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const FORMS = ["one", "few", "many", "other"];

describe("ru.json quality", () => {
  it("no value is an untranslated copy of its English key", () => {
    const bad: string[] = [];
    for (const [path, value] of walk(ru)) {
      const key = path[0]; // the catalog key; the rest of the path is the plural form
      if (typeof value !== "string") continue;
      if (value === key && !EQUAL_ALLOWED.has(key)) bad.push(path.join("."));
    }
    expect(bad, `Untranslated keys: ${bad.join(", ")}`).toEqual([]);
  });

  it("keeps every placeholder in every form", () => {
    const bad: string[] = [];
    for (const [path, value] of walk(ru)) {
      if (typeof value !== "string") continue;
      const key = path[0];
      if (placeholders(value).join() !== placeholders(key).join()) bad.push(path.join("."));
    }
    expect(bad, `Placeholder mismatch: ${bad.join(", ")}`).toEqual([]);
  });

  it("plural keys have the four Russian forms", () => {
    const bad: string[] = [];
    for (const [key, entry] of Object.entries(ru)) {
      if (typeof entry === "string") continue;
      const forms = entry as Record<string, string>;
      if (Object.keys(forms).length !== FORMS.length || FORMS.some((f) => !forms[f])) bad.push(key);
    }
    expect(bad, `Missing plural forms: ${bad.join(", ")}`).toEqual([]);
  });
});
