import { Fragment, useState } from "react";
import { Link } from "react-router";
import { LocalText } from "../language/LanguageContext";
import { useLanguage } from "../language/language-hooks";
import "./adventure-atlas.css";

const regions = [
  {
    name: "Golden Passage", art: "/images/quest-golden-pass.png",
    route: "M210 246 C300 250 390 246 480 239 S560 225 605 211 Q670 198 700 173 T750 150",
    sites: [
      { x: 210, y: 246, name: "Genesis Harbor", kind: "beacon", decor: "lanterns", offset: -78, effect: "The harbor beacon awakens and lights the passage." },
      { x: 750, y: 150, name: "Ledger Crossing", kind: "gate", decor: "blossom", offset: 75, effect: "The crossing opens and a second gate shines across the valley." },
    ],
  },
  {
    name: "Sapphire Citadel", art: "/images/quest-city.png",
    route: "M270 226 C400 230 435 252 545 244 S640 225 730 226",
    sites: [
      { x: 270, y: 226, name: "Custody Gate", kind: "vault", decor: "crystals", offset: -78, effect: "The vault seals activate and the gate gains its protective glow." },
      { x: 730, y: 226, name: "Consensus Spire", kind: "spire", decor: "lanterns", offset: 78, effect: "The spire lights up and energy travels along the citadel bridge." },
    ],
  },
  {
    name: "Astral Observatory", art: "/images/quest-observatory.png",
    route: "M360 270 Q430 238 500 233 Q580 245 660 263",
    sites: [
      { x: 500, y: 233, name: "Supply Observatory", kind: "observatory", decor: "portal", offset: 82, effect: "The observatory opens and its star rings begin to turn." },
      { x: 660, y: 263, name: "Astral Crossing", kind: "gate", decor: "crystals", offset: 75, effect: "The crossing opens and lights the route beyond the observatory." },
    ],
  },
];

function SiteStructure({ site, state }) {
  return <g transform={`translate(${site.x} ${site.y})`} className={`atlas-structure atlas-structure--${state}`}>
    {state === "complete" && <image href={`/images/atlas-decor-${site.decor}.png`}
      x={site.offset - 29} y="-47" width="58" height="49"
      preserveAspectRatio="xMidYMax meet" className="atlas-structure__decor" />}
    <g className="atlas-structure__awakening">
      <path d="M-32 1 -15-66 15-66 32 1Z" fill="url(#site-beam)" />
      <ellipse cy="4" rx="43" ry="10" fill="url(#site-glow)" />
      <path d="m-31-34 2-5 2 5-2 5z m57 5 2-4 2 4-2 4z M-3-54l3-7 3 7-3 7z" fill="#ffe19a" />
    </g>
    <ellipse cy="2" rx="29" ry="7" fill="url(#site-glow)" className="atlas-structure__halo" />
    <image href={`/images/atlas-${site.kind}.png`} x="-80" y="-122" width="160" height="123"
      preserveAspectRatio="xMidYMax meet" className="atlas-structure__art" />
    <ellipse cy="5" rx="23" ry="4" className="atlas-structure__ring" />
  </g>;
}

export default function AdventureAtlas({ page, pageCount, lessons, unlocked, completed, token, preview, mapDrag, movePage }) {
  const region = regions[page % regions.length];
  const [selected, setSelected] = useState(() => {
    const next = lessons.findIndex((lesson, index) => unlocked(index) && !completed(lesson));
    return next < 0 ? 0 : next;
  });
  const { t } = useLanguage();
  const index = Math.min(selected, Math.max(0, lessons.length - 1));
  const lesson = lessons[index];
  const site = region.sites[index] || region.sites[0];
  const finished = lessons.filter(completed).length;
  const routeProgress = lessons.length <= 1 ? 0 : Math.min(1, Math.max(0, finished - 1) / (lessons.length - 1));
  const regionAt = direction => regions[(page + direction) % regions.length];
  function RegionButton({ direction }) {
    const target = regionAt(direction);
    return <button type="button" className={`atlas-region-link atlas-region-link--${direction > 0 ? "next" : "previous"}`}
      onClick={() => movePage(direction)}>
      <img src={target.art} alt="" />
      <span><small><LocalText>{direction > 0 ? "Preview next region" : "Previous region"}</LocalText></small>
        <strong><LocalText>{target.name}</LocalText></strong></span>
      <b aria-hidden="true">{direction > 0 ? "→" : "←"}</b>
    </button>;
  }
  return <div className="adventure-atlas">
    <div className="adventure-atlas__scene" {...mapDrag}
      onPointerMove={event => {
        mapDrag.onPointerMove(event);
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
        event.currentTarget.style.setProperty("--atlas-pan-x", `${x * -8}px`);
        event.currentTarget.style.setProperty("--atlas-pan-y", `${y * -4}px`);
      }}
      onPointerLeave={event => {
        mapDrag.onPointerLeave(event);
        event.currentTarget.style.removeProperty("--atlas-pan-x");
        event.currentTarget.style.removeProperty("--atlas-pan-y");
      }}>
      <div className="adventure-atlas__stage">
      <img className="adventure-atlas__art" src={region.art} alt="" draggable={false} />
      <svg className="adventure-atlas__world" viewBox="0 0 1000 333" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="site-glow"><stop stopColor="#81ffe2" stopOpacity=".9"/><stop offset="1" stopColor="#3df9db" stopOpacity="0"/></radialGradient>
          <linearGradient id="site-beam" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#83ffe1" stopOpacity=".46"/><stop offset="1" stopColor="#83ffe1" stopOpacity="0"/></linearGradient>
        </defs>
        <path d={region.route} className="atlas-route" />
        <path d={region.route} pathLength="1" className="atlas-route--lit"
          strokeDasharray={`${routeProgress} 1`} />
        {index > 0 && <path d={region.route} className="atlas-route--selected" />}
        {index > 0 && <g className="atlas-traveler" aria-hidden="true">
          <circle r="6" fill="#fff0b3" /><circle r="10" fill="none" stroke="#ffe099" strokeWidth="2" />
          <animateMotion key={index} path={region.route} dur="1.6s" fill="freeze" />
        </g>}
        {region.sites.slice(0, lessons.length).map((s, i) => <SiteStructure key={s.name} site={s} state={completed(lessons[i]) ? "complete" : unlocked(i) && !preview ? "active" : "locked"} />)}
      </svg>
      {lessons.map((item, i) => {
        const s = region.sites[i] || region.sites[0];
        const state = completed(item) ? "complete" : unlocked(i) && !preview ? "active" : "locked";
        return <Fragment key={item.id ?? i}><button type="button" className={`atlas-pin atlas-pin--${state} ${s.x > 600 ? "atlas-pin--label-left" : ""} ${index === i ? "atlas-pin--selected" : ""}`}
          style={{ left: s.x / 10 + "%", top: s.y / 3.33 + "%" }}
          data-site={s.name}
          aria-label={`Lesson ${page * 2 + i + 1}: ${item.title} · ${s.name}`} aria-pressed={index === i} onClick={() => setSelected(i)}>
          <span>{state === "complete" ? "✓" : page * 2 + i + 1}</span>
          <span className="atlas-pin__label" aria-hidden="true">
            <strong><LocalText>{s.name}</LocalText></strong>
            <small><LocalText>{state === "complete" ? "Completed" : state === "locked" ? "Preview location" : index === i ? "Selected" : "Select lesson"}</LocalText></small>
          </span>
        </button>
        {index === i && !preview && unlocked(i) && <Link className="atlas-map-open"
          style={{ left: `${Math.max(15, Math.min(82, s.x / 10))}%`, top: `${Math.min(82, s.y / 3.33)}%` }}
          to={`/lessons/${item.id}`}>
          <span aria-hidden="true">▤</span> <LocalText>{completed(item) ? "Review lesson" : "Open lesson"}</LocalText> →
        </Link>}</Fragment>;
      })}
      </div>
      <div className="atlas-map-hint">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 11-7 1-3 6z" fill="currentColor"/></svg>
        <span><strong><LocalText>Choose your next lesson</LocalText></strong>
          <small><LocalText>Click a numbered map marker</LocalText></small></span>
      </div>
      {pageCount > 1 && <nav className="atlas-region-nav" aria-label="Map regions">
        {page > 0 && <RegionButton direction={-1} />}
        {page < pageCount - 1 && <RegionButton direction={1} />}
      </nav>}
    </div>
    {lesson && <div className="atlas-detail" aria-live="polite">
      <p className="atlas-detail__instruction"><LocalText>Choose a lesson location</LocalText></p>
      <div className="atlas-detail__places" aria-label="Adventure locations">
        {lessons.map((item, i) => <button key={item.id ?? i} type="button" aria-pressed={index === i} onClick={() => setSelected(i)}>
          <span>{completed(item) ? "✓" : i + 1}</span> <LocalText>{(region.sites[i] || region.sites[0]).name}</LocalText>
        </button>)}
      </div>
      <div className="atlas-detail__body">
        <div>
          <p className="atlas-detail__eyebrow">Lesson {page * 2 + index + 1} · <LocalText>{site.name}</LocalText></p>
          <h3><LocalText>{lesson.title}</LocalText></h3>
          <p><LocalText>{lesson.summary}</LocalText></p>
        </div>
        {!preview && unlocked(index)
          ? <Link className="atlas-lesson-action" to={`/lessons/${lesson.id}`}>
              <span className="atlas-lesson-action__icon" aria-hidden="true">▤</span>
              <span><small><LocalText>{completed(lesson) ? "Completed lesson" : "Ready to learn"}</LocalText></small>
                <strong>{t(completed(lesson) ? "Review Lesson" : "Open Lesson")}</strong></span>
              <span className="atlas-lesson-action__arrow" aria-hidden="true">→</span>
            </Link>
          : <span className="atlas-detail__locked">🔒 {t(!token ? "Trial: first lesson only. Register to continue." : "Pass the previous exam")}</span>}
      </div>
      <div className="atlas-detail__journey">
        <span className="atlas-detail__journey-icon" aria-hidden="true">✦</span>
        <span><strong><LocalText>{finished === lessons.length ? "Region completed" : "Regional progress"}</LocalText></strong>
          <small>{finished} / {lessons.length} <LocalText>locations restored</LocalText></small></span>
        <span className="atlas-detail__journey-track" aria-hidden="true"><i style={{ width: `${finished / Math.max(lessons.length, 1) * 100}%` }} /></span>
      </div>
      <p className="atlas-detail__effect">✦ <LocalText>{site.effect}</LocalText> {completed(lesson) ? "✓" : ""}</p>
    </div>}
  </div>;
}
