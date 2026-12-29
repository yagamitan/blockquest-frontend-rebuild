import { createContext, useContext } from "react";
export const Context = createContext(null);
export function useLanguage() { return useContext(Context); }
export function translate(text, dictionary) {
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
export function useTranslatedTexts(texts) {
  const { dictionary } = useLanguage();
  return texts.map(text => translate(text, dictionary));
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
