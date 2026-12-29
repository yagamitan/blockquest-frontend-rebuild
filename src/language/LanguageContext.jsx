import { useEffect, useState } from "react";
import { label, languages } from "./languages";
import courseTranslations from "./course-translations.json";

import { Context, useLanguage, translate } from "./language-hooks";
const loaders = {
  zh: () => import("./generated/zh.json"),
  "zh-Hant": () => import("./generated/zh-Hant.json"),
  es: () => import("./generated/es.json"),
  ja: () => import("./generated/ja.json"),
  ko: () => import("./generated/ko.json"),
  de: () => import("./generated/de.json"),
  fr: () => import("./generated/fr.json"),
};
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("blockquest-language");
    return languages.some(([code]) => code === saved) ? saved : "en";
  });
  const [loaded, setLoaded] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("blockquest-language", language);
    let active = true;
    setError("");
    if (loaders[language]) loaders[language]().then(m => {
      if (active) setLoaded({ code: language, dictionary: m.default });
    }).catch(() => { if (active) setError("Translation could not be loaded. Please try again."); });
    return () => { active = false; };
  }, [language]);
  const dictionary = loaded?.code === language
    ? { ...loaded.dictionary, ...courseTranslations[language] }
    : null;
  const t = key => {
    const fixed = label(key, language);
    return fixed !== key ? fixed : translate(key, dictionary);
  };
  return <Context.Provider value={{ language, changeLanguage: code => {
    if (languages.some(([c]) => c === code)) setLanguage(code);
  }, t, dictionary, error }}>{children}</Context.Provider>;
}
export function LanguagePicker() {
  const { language, changeLanguage, error } = useLanguage();
  return <div className="language-picker">
    <select aria-label="Language / 语言" value={language} onChange={e => changeLanguage(e.target.value)}>
      {languages.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </select>
    {error && <span role="status">{error}</span>}
  </div>;
}
export function LocalText({ children }) {
  const { t } = useLanguage();
  return t(children);
}
