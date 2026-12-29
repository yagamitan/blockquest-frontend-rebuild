import { createContext, useContext, useEffect, useState } from "react";
import { label, languages } from "./languages";
import courseTranslations from "./course-translations.json";

const Context = createContext(null);
const loaders = {
  zh: () => import("./generated/zh.json"),
  "zh-Hant": () => import("./generated/zh-Hant.json"),
  es: () => import("./generated/es.json"),
  ja: () => import("./generated/ja.json"),
  ko: () => import("./generated/ko.json"),
  de: () => import("./generated/de.json"),
  fr: () => import("./generated/fr.json"),
};
function translate(text, dictionary) {
  if (typeof text !== "string" || !dictionary) return text;
  return text.split("\n").map(line => {
    const prefix = line.match(/^(#{1,6} |[-*] )/)?.[0] || "";
    const parts = line.slice(prefix.length).split("**").map(part => {
      const key = part.trim(), value = dictionary[key];
      if (!key || !value) return part;
      return part.replace(key, () => value);
    });
    return prefix + parts.join("**");
  }).join("\n");
}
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
export function useLanguage() { return useContext(Context); }
export function LanguagePicker() {
  const { language, changeLanguage, error } = useLanguage();
  return <div className="language-picker">
    <select aria-label="Language / 语言" value={language} onChange={e => changeLanguage(e.target.value)}>
      {languages.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </select>
    {error && <span role="status">{error}</span>}
  </div>;
}
export function useTranslatedTexts(texts) {
  const { dictionary } = useLanguage();
  return texts.map(text => translate(text, dictionary));
}
export function LocalText({ children }) {
  const { t } = useLanguage();
  return t(children);
}
export function useTranslatedLesson(lesson) {
  const { t, dictionary } = useLanguage();
  if (!lesson) return lesson;
  return { ...lesson, title: t(lesson.title), summary: t(lesson.summary),
    content: translate(lesson.content, dictionary),
    questions: (lesson.questions || []).map(q => ({ ...q, prompt: translate(q.prompt, dictionary),
      option_a: translate(q.option_a, dictionary), option_b: translate(q.option_b, dictionary),
      option_c: translate(q.option_c, dictionary) })) };
}
