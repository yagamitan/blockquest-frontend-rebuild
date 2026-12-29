import { useLanguage } from "../language/language-hooks";
import "./chapter-comics.css";

export default function ComicFrame({ src, alt, dialogue, monochrome = false }) {
  const { t } = useLanguage();
  const [speaker1, line1, speaker2, line2] = dialogue;
  return <figure className={`chapter-panel${monochrome ? " chapter-panel--ink" : ""}`}>
    <div className="chapter-panel__art">
      <img src={src} alt={alt} loading="lazy" />
      <div className="chapter-panel__speech">
        <p><strong>{speaker1}</strong><span>{t(line1)}</span></p>
        <p><strong>{speaker2}</strong><span>{t(line2)}</span></p>
      </div>
    </div>
  </figure>;
}
