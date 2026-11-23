import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it } from 'vitest';
import { NativeError } from '../src/shared/correlator';
import { setLanguage, t } from '../src/shared/i18n';

const SRC = fileURLToPath(new URL('../src', import.meta.url));

// The modules capture `api` at import time, so the mock must exist before they are imported.
const created: Array<{ id: string; title: string }> = [];
const titles: string[] = [];
const chromeMock = {
  runtime: { lastError: undefined, getManifest: () => ({ version: '1.2.5' }) },
  contextMenus: {
    create: (item: { id: string; title: string }, cb?: () => void) => {
      created.push(item);
      cb?.();
    },
    removeAll: async () => {},
    onClicked: { addListener: () => {} },
  },
  action: {
    setTitle: (o: { title: string }) => {
      titles.push(o.title);
      return Promise.resolve();
    },
    setBadgeText: () => Promise.resolve(),
    setBadgeBackgroundColor: () => Promise.resolve(),
  },
  storage: {
    local: { get: async () => ({}), set: async () => {} },
    onChanged: { addListener: () => {} },
  },
};
(globalThis as unknown as { chrome: unknown }).chrome = chromeMock;

const { createMenus } = await import('../src/background/menus');
const { showUnreachable, reflectConnection } = await import('../src/background/badge');
const { noticeFor } = await import('../src/background/video');

beforeEach(() => {
  created.length = 0;
  titles.length = 0;
});

describe('context menu titles', () => {
  it('are Russian when the UI language is ru', async () => {
    setLanguage('ru');
    await createMenus();
    expect(created.map((c) => c.title)).toEqual([
      'Скачать через Prism',
      'Скачать выделенные ссылки через Prism',
      'Скачать все ссылки через Prism',
      'Скачать все изображения через Prism',
      'Скачать все видео через Prism',
    ]);
  });

  it('stay English with an unknown UI language', async () => {
    setLanguage('en');
    await createMenus();
    expect(created.map((c) => c.title)).toEqual([
      'Download with Prism',
      'Download selection links with Prism',
      'Download all links with Prism',
      'Download all images with Prism',
      'Download all videos with Prism',
    ]);
  });
});

describe('badge tooltip', () => {
  it('is Russian for the two known states', () => {
    setLanguage('ru');
    showUnreachable(true);
    expect(titles.at(-1)).toBe('Prism — не отвечает');
    reflectConnection({ state: 'host_missing' });
    expect(titles.at(-1)).toBe('Prism — интеграция с браузером не установлена');
    showUnreachable(false);
    expect(titles.at(-1)).toBe('Prism');
  });

  it('passes a runtime error message through unchanged', () => {
    setLanguage('ru');
    showUnreachable(true, 'Native host has exited.');
    expect(titles.at(-1)).toBe('Prism — Native host has exited.');
  });
});

describe('video notices', () => {
  it('are Russian for the codes the extension owns', () => {
    setLanguage('ru');
    expect(noticeFor(new NativeError('timeout', ''))).toBe(
      'Prism слишком долго читал эту страницу — показываю потоки, найденные на этой странице.',
    );
    expect(noticeFor(new NativeError('host_missing', ''))).toBe(
      'Интеграция с браузером не установлена — откройте Prism › Настройки › Интеграция с браузером.',
    );
    expect(noticeFor(new NativeError('app_error', 'sign in required'))).toBe(
      'Это видео требует входа: войдите на сайт в этом браузере и попробуйте снова.',
    );
  });

  it('passes the app reply through untranslated', () => {
    setLanguage('ru');
    expect(noticeFor(new NativeError('app_error', 'nothing to download here'))).toBe('nothing to download here');
    expect(noticeFor(new NativeError('not_a_video_page', 'this is a profile, not a video'))).toBe(
      'this is a profile, not a video',
    );
  });
});

describe('in-page video button', () => {
  const code = readFileSync(`${SRC}/content/video-button.ts`, 'utf8');

  it('shows the translated label but sends the key itself to the app', () => {
    setLanguage('ru');
    expect(t('Best quality')).toBe('Лучшее качество');
    expect(code, 'the payload must keep the untranslated label').toMatch(/choose\(\{[^}]*label: 'Best quality'/);
  });

  it('sets lang on the pill host only, never on the page root', () => {
    expect(code).toMatch(/host\.setAttribute\('lang', getLanguage\(\)\)/);
    expect(code, 'the content script must not touch the page <html>').not.toMatch(/document\.documentElement\.lang/);
  });
  it('resolves the language once per page load', () => {
    const content = readFileSync(`${SRC}/content/index.ts`, 'utf8');
    expect(content).toMatch(/setLanguage\(uiLanguage\(\)\)/);
    expect(content.indexOf('setLanguage(uiLanguage())')).toBeLessThan(content.indexOf('initBypass()'));
  });
});

describe('options page (static labels)', () => {
  const html = readFileSync(`${SRC}/options/options.html`, 'utf8');
  const code = readFileSync(`${SRC}/options/options.ts`, 'utf8');

  it('renders its static labels through the catalog', () => {
    const keys = [...html.matchAll(/\bdata-i18n(?:-title|-aria)?="((?:\\.|[^"\\])*)"/g)].map(
      (m) => JSON.parse(`"${m[1]}"`) as string,
    );
    expect(keys.length, 'options.html has no data-i18n keys').toBeGreaterThan(15);
  });

  it('resolves the language, then runs the DOM pass before the form is filled', () => {
    const lang = code.indexOf('setLanguage(uiLanguage())');
    const dom = code.indexOf('localize(document)');
    expect(lang, 'options.ts does not resolve the browser language').toBeGreaterThan(-1);
    expect(dom, 'options.ts does not call localize()').toBeGreaterThan(lang);
    expect(dom, 'localize() runs after the form is filled').toBeLessThan(code.indexOf('void load();'));
  });
});
