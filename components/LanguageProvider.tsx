'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { siteCopy, type SiteLanguage } from '@/lib/site-copy';

type LanguageContextValue = { language: SiteLanguage; setLanguage: (language: SiteLanguage) => void; copy: typeof siteCopy.en };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ initialLanguage, children }: { initialLanguage: SiteLanguage; children: ReactNode }) {
  const [language, setCurrentLanguage] = useState<SiteLanguage>(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  function setLanguage(next: SiteLanguage) {
    document.cookie = `eitex-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    setCurrentLanguage(next);
  }

  return <LanguageContext.Provider value={{ language, setLanguage, copy: siteCopy[language] }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('LanguageProvider is missing');
  return context;
}
