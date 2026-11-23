import { afterEach, describe, expect, it } from 'vitest';
import { resolveLanguage, setLanguage, t, uiLanguage } from '../src/shared/i18n';

const savedChrome = (globalThis as { chrome?: unknown }).chrome;
// Node's `navigator` is a getter-only property, so the stub replaces the descriptor and restores it.
const savedNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');

function stubNavigator(language: string) {
  Object.defineProperty(globalThis, 'navigator', { value: { language }, configurable: true });
}

afterEach(() => {
  (globalThis as { chrome?: unknown }).chrome = savedChrome;
  if (savedNavigator) Object.defineProperty(globalThis, 'navigator', savedNavigator);
});

describe('extension catalog', () => {
  it('picks Russian plural forms by count', () => {
    setLanguage('ru');
    expect(t('Sent {count} items to Prism', { count: 1 })).toBe('Отправлено 1 объект в Prism');
    expect(t('Sent {count} items to Prism', { count: 3 })).toBe('Отправлено 3 объекта в Prism');
    expect(t('Sent {count} items to Prism', { count: 5 })).toBe('Отправлено 5 объектов в Prism');
  });

  it('falls back to the English key for an unknown language and a missing entry', () => {
    setLanguage('sv');
    expect(t('Sent {count} items to Prism', { count: 2 })).toBe('Sent 2 items to Prism');
    expect(t('Nothing in this catalog', {})).toBe('Nothing in this catalog');
  });

  it('resolves the browser language to a catalog code', () => {
    expect(resolveLanguage(['ru-RU', 'en'])).toBe('ru');
    expect(resolveLanguage(['de'])).toBe('en');
    expect(resolveLanguage(['zh-TW'])).toBe('en');
  });

  it('reads the language from the browser UI, falling back to navigator for content scripts', () => {
    (globalThis as { chrome?: unknown }).chrome = { i18n: { getUILanguage: () => 'ru-RU' } };
    expect(setLanguage(uiLanguage())).toBe('ru');
    (globalThis as { chrome?: unknown }).chrome = {};
    stubNavigator('ru-RU');
    expect(setLanguage(uiLanguage())).toBe('ru');
    (globalThis as { chrome?: unknown }).chrome = { i18n: { getUILanguage: () => 'de' } };
    expect(setLanguage(uiLanguage())).toBe('en');
  });
});
