import AdventureAtlas from "./AdventureAtlas";
import { LocalText } from "../language/LanguageContext";
import { useLanguage } from "../language/language-hooks";

import useMapDrag from "./use-map-drag";
import WorldEntrance from "../players/WorldEntrance";
import ArcadeBanner from "../players/ArcadeBanner";
import HomeDiscover from "./HomeDiscover";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/auth-context";


const API = import.meta.env.VITE_API;

import SideQuestRoutes from "./SideQuestRoutes";

export default function LessonList() {
  const { t } = useLanguage();
  const { token, logout, isAdmin } = useAuth();
  const [progress, setProgress] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [mapPage, setMapPage] = useState(() => {
    try {
      return Number(sessionStorage.getItem("blockquest-main-map-page")) || 0;
    } catch {
      return 0;
    }
  });
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLessons() {
      try {
        const response = await fetch(`${API}/lessons`);

        if (!response.ok) {
          throw new Error("Could not load lessons.");
        }

        const data = await response.json();
        setCatalog(data);
        setLessons(data.filter((lesson) => (lesson.path_key || "main") === "main").sort((a, b) => a.lesson_order - b.lesson_order));
      } catch (error) {
        setError(error.message);
      }
    }

    loadLessons();
  }, []);
  useEffect(() => {
    async function loadProgress() {
      if (!token) {
        setProgress([]);
        return;
      }
      try {
        const response = await fetch(`${API}/lessons/progress`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            logout();
            setError("Your session expired. Log in again to save progress.");
            return;
          }
          throw new Error("Could not load learning progress.");
        }
        const data = await response.json();
        setProgress(data);
      } catch (error) {
        setError(error.message);
      }
    }
    loadProgress();
  }, [token, logout]);

  const previewLessons = [
    { title: "What Is Cryptocurrency?", summary: "The basics of digital assets and why they matter." },
    { title: "How Does a Blockchain Work?", summary: "Understand how transactions are recorded and secured." },
  ];
  const showingPreview = Boolean(error && lessons.length === 0);
  const visibleLessons = showingPreview ? previewLessons : lessons;

  const progressByLessonId = new Map(
    progress.map((item) => [item.lesson_id, item.completed]),
  );
  const completedCount = lessons.filter((lesson) =>
    progressByLessonId.get(lesson.id),
  ).length;

  const progressPercent = lessons.length
    ? Math.round((completedCount / lessons.length) * 100)
    : 0;

  function isLessonUnlocked(index) {
    if (index === 0 || isAdmin) return true;
    if (!token) return false;
    return lessons.slice(0, index).every((lesson) => progressByLessonId.get(lesson.id));
  }

  const nextLessonIndex = lessons.findIndex(
    (lesson, index) =>
      isLessonUnlocked(index) && !progressByLessonId.get(lesson.id),
  );
  const nextLesson = lessons[nextLessonIndex];
  const pageCount = Math.max(1, Math.ceil(visibleLessons.length / 2));
  const firstIncomplete = lessons.findIndex(lesson => !progressByLessonId.get(lesson.id));
  const unlockedPage = isAdmin || firstIncomplete < 0 ? pageCount - 1 : Math.floor(firstIncomplete / 2);
  const currentPage = Math.max(0, Math.min(mapPage, pageCount - 1));
  const pageStart = currentPage * 2;

  function moveMapPage(direction) {
    const nextPage = Math.max(0, Math.min(pageCount - 1, currentPage + direction));
    setMapPage(nextPage);
    try {
      sessionStorage.setItem("blockquest-main-map-page", String(nextPage));
    } catch {
      // Map navigation still works when browser storage is unavailable.
    }
  }

  const mapDrag = useMapDrag(moveMapPage);
  const mapNames = ["Golden Passage", "Sapphire Citadel", "Astral Observatory"];
  const mapName = mapNames[currentPage % mapNames.length];
  const sectionCompleted = visibleLessons.slice(pageStart, pageStart + 2).filter(l => progressByLessonId.get(l.id)).length;

  return (
    <section className="lesson-page lesson-home">
      <div className="welcome-banner">
            <span className="bq-ornate-frame" aria-hidden="true" />
        <div className="welcome-banner__copy">
          <h1><LocalText>Welcome to BlockQuest!</LocalText></h1>
          <p className="welcome-banner__subtitle"><LocalText>Learn Blockchain Through an Epic RPG Adventure</LocalText></p>
          <div className="welcome-banner__features">
            <span>▤ <LocalText>Learn</LocalText></span>
            <span>⚔ <LocalText>Quest</LocalText></span>
            <span>◇ <LocalText>Earn XP</LocalText></span>
            <span>♜ <LocalText>Level Up</LocalText></span>
          </div>
          {!token && <p className="welcome-banner__trial"><LocalText>Guest preview: first lesson of each path. Register to save progress.</LocalText></p>}
        </div>
        <div className="welcome-banner__character">


        </div>
      </div>

      {error && <p className="home-error" role="status">{showingPreview ? "Learning server is unavailable. Showing a lesson preview." : error}</p>}

      <div className="home-dashboard">
        <div className="home-dashboard__main">
          <section className="quest-map-panel" aria-labelledby="main-quest-title">
            <span className="bq-ornate-frame" aria-hidden="true" />
            <div className="quest-map-panel__header">
              <h2 id="main-quest-title"><span aria-hidden="true">⚑</span> {t("Main Quest")}</h2>
              <p><LocalText>{mapName}</LocalText> · <LocalText>Region</LocalText> {currentPage + 1}</p>
              <div className="quest-map-panel__progress">
                <strong>Progress: {progressPercent}%</strong>
                <span className="quest-map-panel__track"><span style={{ width: `${progressPercent}%` }} /></span>
              </div>
            </div>
            <AdventureAtlas key={currentPage + ":" + completedCount} page={currentPage} pageCount={pageCount}
              lessons={visibleLessons.slice(pageStart, pageStart + 2)}
              unlocked={index => isLessonUnlocked(pageStart + index)}
              completed={lesson => Boolean(progressByLessonId.get(lesson.id))}
              token={token} preview={showingPreview} mapDrag={mapDrag} movePage={moveMapPage} />
            <div className="map-world-status" role="status" aria-live="polite">
              <strong>✦ <LocalText>{mapName}</LocalText> · {sectionCompleted}/{Math.min(2, visibleLessons.length - pageStart)} <LocalText>beacons lit</LocalText></strong>
              <span className="map-world-status__hint"><LocalText>{currentPage < unlockedPage ? "Drag left or use the arrow for the next region." : "Select a location to inspect it. Drag or use the arrows to preview other regions."}</LocalText></span>
            </div>
            {currentPage < pageCount - 1 && !showingPreview &&
              visibleLessons.slice(pageStart, pageStart + 2).every((lesson) => progressByLessonId.get(lesson.id)) &&
              <div className="map-page-complete" role="status">
                <span>Section complete! The next map is ready.</span>
                <button type="button" onClick={() => moveMapPage(1)}>Continue to next map →</button>
              </div>}
            {pageCount > 1 && <nav className="map-page-nav" aria-label="Main quest map sections">
              <span aria-live="polite">Map section {currentPage + 1} / {pageCount} · Lessons {pageStart + 1}–{Math.min(pageStart + 2, visibleLessons.length)} of {visibleLessons.length}</span>
            </nav>}
            {currentPage < pageCount - 1 && currentPage >= unlockedPage && <p className="map-unlock-hint">Complete this section to unlock its lessons. Other regions can be previewed.</p>}
          </section>



          <SideQuestRoutes catalog={catalog} />
          <HomeDiscover />
          <ArcadeBanner />
          <WorldEntrance />
        </div>

        <aside className="quest-guide" aria-labelledby="home-guide-title">
            <span className="bq-ornate-frame" aria-hidden="true" />
          <h2 id="home-guide-title">▤ {t("B’s Guide")}</h2>
          <p className="quest-guide__subtitle"><LocalText>Tips from Your Journey Companion</LocalText></p>
          <div className="quest-guide__message">
            <strong>{nextLesson ? "You’re doing great!" : lessons.length ? "Quest complete!" : "Welcome, Explorer!"}</strong>
            <p>{nextLesson
              ? "Keep going! Every lesson brings you closer to mastering the blockchain basics."
              : lessons.length ? "Main Quest cleared. I expected nothing less. Mostly." : "Your learning adventure starts with the first lesson."}</p>
          </div>
          <div className="quest-guide__scene">
            <img src="/images/mr-b-whitehair-guide.png" alt="Mr. B sitting with his lantern" />
          </div>
          <div className="quest-guide__progress">
            <strong>▥ {t("Course progress")}</strong>
            <span className="quest-map-panel__track"><span style={{ width: `${progressPercent}%` }} /></span>
            <p>{completedCount} of {lessons.length} lessons completed</p>
          </div>

          {nextLesson && <Link className="quest-guide__next" to={`/lessons/${nextLesson.id}`}><LocalText>Continue quest →</LocalText></Link>}
        </aside>
      </div>
      <div className="quest-world-footer" aria-hidden="true" />
    </section>
  );
}