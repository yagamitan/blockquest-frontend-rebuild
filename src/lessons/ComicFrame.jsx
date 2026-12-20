import { useLanguage } from "../language/LanguageContext";

export default function ComicFrame({ src, alt, dialogue }) {
  const { t } = useLanguage();
  const [speaker1, line1, speaker2, line2] = dialogue;
  return <div className="comic-frame">
    <img src={src} alt={alt} loading="lazy" />
    <div className="comic-frame__bubbles">
      <p><strong>{speaker1}</strong><span>{t(line1)}</span></p>
      <p><strong>{speaker2}</strong><span>{t(line2)}</span></p>
    </div>
  </div>;
}
