'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useCallback,
  useSyncExternalStore
} from 'react';
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';

const STORAGE_KEY = 'nirvaya_lang';
const LANG_CHANGE_EVENT = 'nirvaya-lang-change';

const LanguageContext = createContext({
  lang: 'en',
  isHindi: false,
  setLang: () => {},
  t: en
});

function subscribeToLang(callback) {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (e) => {
    if (e.key === STORAGE_KEY) callback();
  };
  const handleCustom = () => callback();
  window.addEventListener('storage', handleStorage);
  window.addEventListener(LANG_CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(LANG_CHANGE_EVENT, handleCustom);
  };
}

function getLangSnapshot() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  } catch (_) {
    return 'en';
  }
}

function getServerLangSnapshot() {
  return 'en';
}

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(
    subscribeToLang,
    getLangSnapshot,
    getServerLangSnapshot
  );

  // Sync <html lang="..."> attribute for font rendering & accessibility
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
      if (lang === 'hi') {
        document.documentElement.classList.add('lang-hi');
      } else {
        document.documentElement.classList.remove('lang-hi');
      }
    }
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    const normalized = nextLang === 'hi' ? 'hi' : 'en';
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch (_) {
      // Ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    }
  }, []);

  const value = useMemo(
    () => ({
      lang,
      isHindi: lang === 'hi',
      setLang,
      t: lang === 'hi' ? hi : en
    }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
