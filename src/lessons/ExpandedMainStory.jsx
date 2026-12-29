import { useState } from "react";
import ComicFrame from "./ComicFrame";
import StudioPortrait from "../players/StudioPortrait";
import { useLanguage } from "../language/language-hooks";
import "./expanded-story.css";

import { expandedDialogue } from './expanded-dialogue.js';

export default function ExpandedMainStory({ order, section }) {
  const { t } = useLanguage();
  const [reveal, setReveal] = useState(false);
  const dialogue = expandedDialogue[order]?.[section];
  if (!dialogue) return null;
  return <aside className="expanded-story">
    {section === 0 && order < 34 ? <ComicFrame src={`/images/main-field-${order}.png`} alt="BlockQuest field scene" dialogue={dialogue} /> :
      <div className="expanded-story__dialogue">
        <div className="expanded-story__speaker"><StudioPortrait name={dialogue[0]} /><p><strong>{dialogue[0]}</strong> {t(dialogue[1])}</p></div>
        <button type="button" aria-expanded={reveal} onClick={() => setReveal(!reveal)}>
          {reveal ? t("Hide response") : t("Reveal response")} ↓
        </button>
        {reveal && <div className="expanded-story__speaker"><StudioPortrait name={dialogue[2]} /><p><strong>{dialogue[2]}</strong> {t(dialogue[3])}</p></div>}
      </div>}
  </aside>;
}
