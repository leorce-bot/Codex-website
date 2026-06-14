"use client";

import { languages } from "@/lib/i18n";
import type { LanguageCode } from "@/lib/i18n";
import { useI18n } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();
  const currentLanguage = languages.find((item) => item.code === language) || languages[0];

  return (
    <div className="language-switcher">
      <label className="sr-only" htmlFor="language-select">
        {t("nav.language")}
      </label>
      <select
        aria-label={t("nav.language")}
        id="language-select"
        value={language}
        onChange={(event) => setLanguage(event.target.value as LanguageCode)}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
      <span aria-hidden="true">{currentLanguage.label}</span>
    </div>
  );
}
