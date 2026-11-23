import { describe, expect, it } from 'vitest';
import { type Catalog } from '../src/shared/i18n';
import ru from '../src/locales/ru.json';

// Proper names and technical abbreviations stay identical in Russian.
const EQUAL_ALLOWED = new Set([
  'Prism', 'ZIP', 'MP4', 'MP3', 'HTTP', 'HTTPS', 'FTP', 'SFTP', 'BitTorrent', 'HLS', 'DASH',
  'YouTube', 'MIME', 'URL', 'API', 'CDN', 'KB', 'MB', 'GB', 'Alt', 'Shift', 'Ctrl',
  'Prism — {status}', // brand + placeholder shell: the Russian value is the same string
]);

function walk(obj: Catalog, path: string[] = []): Array<[string[], unknown]> {
  const out: Array<[string[], unknown]> = [];
  for (const [key, value] of Object.entries(obj)) {
    if (value && typeof value === 'object') out.push(...walk(value as Catalog, [...path, key]));
    else out.push([[...path, key], value]);
  }
  return out;
}

describe('ru.json quality', () => {
  it('no value is an untranslated copy of its English key', () => {
    const bad: string[] = [];
    for (const [path, value] of walk(ru as Catalog)) {
      const key = path[path.length - 1];
      if (typeof value !== 'string') continue;
      if (value === key && !EQUAL_ALLOWED.has(key)) bad.push(key);
    }
    expect(bad, `Untranslated keys: ${bad.join(', ')}`).toEqual([]);
  });
});
