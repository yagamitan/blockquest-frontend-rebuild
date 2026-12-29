import { fieldInsights } from "./field-insight-data";
import { useLanguage } from "../language/language-hooks";

export default function FieldInsight({ order, section, last }) {
  const { language } = useLanguage();
  const entry = fieldInsights[order]?.[last ? 1 : 0];
  if (!entry || (!last && section !== 0)) return null;
  const chinese = language === "zh";
  return (
    <aside className="field-insight">
      <span className="field-insight__label">◇ {chinese ? "探索笔记" : "Explorer’s Insight"}</span>
      <p>{entry[chinese ? 1 : 0]}</p>
    </aside>
  );
}
