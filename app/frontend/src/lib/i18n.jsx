import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import zh from '../content/zh';
import en from '../content/en';

export const LOCALES = { zh, en };
export const DEFAULT_LOCALE = 'zh';
const STORAGE_KEY = 'atoms-locale';
const URL_PARAM = 'lang';

export const isLocale = (value) => value === 'zh' || value === 'en';

/** Priority: /zh or /en path prefix, then legacy ?lang=, then the saved choice, then Chinese by default. */
function detectLocale() {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  const fromPath = window.location.pathname.split('/')[1];
  if (isLocale(fromPath)) return fromPath;
  const fromUrl = new URLSearchParams(window.location.search).get(URL_PARAM);
  if (isLocale(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Storage unavailable: fall back to the default language.
  }
  return DEFAULT_LOCALE;
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectLocale);
  const t = LOCALES[locale];

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [t]);

  const setLocale = useCallback((next) => {
    if (!isLocale(next)) return;
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies for this session.
    }
    const url = new URL(window.location.href);
    if (url.searchParams.has(URL_PARAM)) {
      url.searchParams.delete(URL_PARAM);
      window.history.replaceState(window.history.state, '', url);
    }
  }, []);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}
