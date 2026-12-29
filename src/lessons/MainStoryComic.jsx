import "./course-polish.css";
import ComicFrame from "./ComicFrame";
import CompanionComic from "./CompanionComic";

import { mainDialogue } from './main-dialogue.js';

export function SceneLoading() {
  return <div className="course-scene-loading bq-scene-transition" role="img" aria-label="Loading the next scene">
    <div className="bq-scene-transition__poses" aria-hidden="true">
      {[0, 1, 2, 3].map(i => <img key={i} src={`/images/mr-b-loading-${i}.png`} alt="" style={{ animationDelay: `${i * .9}s` }} />)}
    </div>
    <div className="bq-scene-transition__track" aria-hidden="true"><span /></div>
    <strong aria-hidden="true">Loading<span className="bq-scene-transition__dots">.........</span></strong>
  </div>;
}

export default function MainStoryComic({ order, section }) {
  const lines = mainDialogue[order];
  if (!lines || section >= lines.length) return <CompanionComic order={order} section={section} variant={0} />;
  const index = Math.min(section, lines.length - 1);
  return <aside className="course-story" aria-label="Illustrated story">
    <ComicFrame src={`/images/course-scenes/${order}-${index}.jpg`} alt={`BlockQuest story scene ${section + 1}`} dialogue={lines[index]} />
  </aside>;
}
