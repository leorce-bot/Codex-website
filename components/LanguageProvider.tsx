"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import type { ComponentProps, ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  defaultLanguage,
  isLanguageCode,
  translate
} from "@/lib/i18n";
import type { LanguageCode, TranslationKey } from "@/lib/i18n";

const storageKey = "paurak-language";

type LanguageContextValue = {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getMetaPrefix(pathname: string) {
  if (pathname.startsWith("/products/")) {
    return "meta.product";
  }

  if (pathname.startsWith("/contact")) {
    return "meta.contact";
  }

  if (pathname.startsWith("/inquiry")) {
    return "meta.inquiry";
  }

  return "meta.home";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [language, setLanguageState] = useState<LanguageCode>(defaultLanguage);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(storageKey);

    if (isLanguageCode(savedLanguage)) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = useCallback((nextLanguage: LanguageCode) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(storageKey, nextLanguage);
  }, []);

  const t = useCallback((key: TranslationKey) => translate(language, key), [language]);

  useEffect(() => {
    const metaPrefix = getMetaPrefix(pathname);
    document.documentElement.lang = language;
    document.title = t(`${metaPrefix}.title` as TranslationKey);

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = t(`${metaPrefix}.description` as TranslationKey);
    }
  }, [language, pathname, t]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useI18n must be used inside LanguageProvider.");
  }

  return context;
}

export function T({ k }: { k: TranslationKey }) {
  const { t } = useI18n();

  return <>{t(k)}</>;
}

export function I18nInput({
  placeholderKey,
  ...props
}: Omit<ComponentProps<"input">, "placeholder"> & { placeholderKey: TranslationKey }) {
  const { t } = useI18n();

  return <input {...props} placeholder={t(placeholderKey)} />;
}

export function I18nTextarea({
  placeholderKey,
  ...props
}: Omit<ComponentProps<"textarea">, "placeholder"> & { placeholderKey: TranslationKey }) {
  const { t } = useI18n();

  return <textarea {...props} placeholder={t(placeholderKey)} />;
}
