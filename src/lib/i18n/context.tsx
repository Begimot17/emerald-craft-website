'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Locale, Translations } from './types';
import en from './translations/en.json';
import ga from './translations/ga.json';
import ru from './translations/ru.json';

const translations: Record<Locale, Translations> = { en, ga, ru };

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && !Array.isArray(acc)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null;
    if (saved && ['en', 'ga', 'ru'].includes(saved)) {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
  };

  const t = (key: string): string => {
    const trans = translations[locale] as unknown as Record<string, unknown>;
    const value = getNestedValue(trans, key);
    if (typeof value === 'string') return value;
    return key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used within I18nProvider');
  return ctx;
}

export function useTranslations<T>(key: string): T {
  const { locale } = useContext(I18nContext)!;
  const trans = translations[locale] as unknown as Record<string, unknown>;
  const value = getNestedValue(trans, key);
  return value as T;
}
