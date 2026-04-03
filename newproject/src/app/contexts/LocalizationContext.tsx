import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';

type SupportedLanguage = 'en' | 'te' | 'hi' | 'ta';

interface LocalizationContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, fallback?: string) => string;
}

const LocalizationContext = createContext<LocalizationContextValue | undefined>(undefined);

const defaultDictionary: Record<string, string> = {
  greeting: 'Welcome',
  chatbot_title: 'Chat Support',
  shipping: 'Shipping policy',
};

export function LocalizationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [dictionary, setDictionary] = useState<Record<string, string>>(defaultDictionary);

  useEffect(() => {
    api.node.localizationContent(language)
      .then((response) => setDictionary(response.content))
      .catch(() => setDictionary(defaultDictionary));
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key: string, fallback?: string) => dictionary[key] || fallback || key,
    }),
    [language, dictionary],
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}

export function useLocalization() {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within LocalizationProvider');
  }
  return context;
}
