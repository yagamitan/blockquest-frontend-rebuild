import { LocalText } from "../language/LanguageContext";
import { useLanguage } from "../language/language-hooks";
import HomeLoadoutCard from "../players/HomeLoadoutCard";
import WorldEntrance from "../players/WorldEntrance";
import ArcadeBanner from "../players/ArcadeBanner";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/auth-context";


const API = import.meta.env.VITE_API;

const electiveRoutes = [
  {
    scene: "bitcoin",
    title: "Bitcoin",
    description:
      "Explore Bitcoin, proof of work, mining, and how the network records transactions.",
  },
  {
    scene: "ethereum",
    title: "Ethereum & Smart Contracts",
    description:
      "Learn how Ethereum works and how smart contracts power tokens and apps.",
  },
  {
    scene: "defi",
    title: "DeFi & Decentralized Exchanges",
    description:
      "Explore liquidity pools, swaps, lending and the risks behind DeFi protocols.",
  },
  {
    scene: "tokenomics",
    title: "Tokenomics & Market Data",
    description:
      "Learn about circulating supply, total supply, and market capitalization.",
  },
  {
    scene: "trading",
    title: "Trading & Technical Analysis",
    description:
      "Explore exchanges, charts, spot trading, and risk management.",
  },
  {
    scene: "networks",
    title: "Networks & Ecosystems",
    description:
      "Compare blockchain networks, including Solana, Avalanche, and Layer 2s.",
  },
];

export default function LessonList() {
  const { t } = useLanguage();
  const { token, logout, isAdmin } = useAuth();
  const [progress, setProgress] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [catalog, setCatalog] = useState([]);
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
        setLessons(data.filter((lesson) => (lesson.path_key || "main") === "main"));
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

  function renderMapLessons(items, offset) {
    return items.map((lesson, position) => {
      const index = position + offset;
                  const unlocked = !showingPreview && isLessonUnlocked(index);
                  const completed = progressByLessonId.get(lesson.id);
                  return (
                    <li className={`map-lesson ${unlocked ? "map-lesson--open" : "map-lesson--locked"} ${showingPreview && index === 0 ? "map-lesson--preview" : ""}`} key={lesson.id ?? lesson.title}>
                      <span className="map-lesson__icon" aria-hidden="true">{completed ? "✓" : unlocked ? "▤" : "🔒"}</span>
                      <div className="map-lesson__copy">
                        <span className="map-lesson__number">Lesson {index + 1}</span>
                        <h3><LocalText>{lesson.title}</LocalText></h3>
                        <p><LocalText>{lesson.summary}</LocalText></p>
                        {unlocked ? (
                          <Link className="map-lesson__action" to={`/lessons/${lesson.id}`}>
                            {t(completed ? "Review Lesson" : "Open Lesson")} <span aria-hidden="true">→</span>
                          </Link>
                        ) : (
                          <span className="map-lesson__locked">🔒 {showingPreview ? "Preview" : !token ? t("Trial: first lesson only. Register to continue.") : t("Pass the previous exam")}</span>
                        )}
                      </div>
                    </li>
                  );
    });
  }

  return (
    <section className="lesson-page lesson-home">
      <div className="welcome-banner">
        <div className="welcome-banner__copy">
          <h1><LocalText>Welcome to BlockQuest!</LocalText></h1>
          <p className="welcome-banner__subtitle"><LocalText>A Crypto Education RPG</LocalText></p>
          <p><LocalText>Learn blockchain step by step, build real skills, and grow your crypto knowledge with fun quests.</LocalText></p>
        </div>
        <div className="welcome-banner__character">
          <p className="welcome-banner__dialogue">
            <strong><LocalText>Hi, Explorer! I’m Mr. B!</LocalText></strong>
            I’ll be your blockchain guide. Let’s build your crypto knowledge step by step!
          </p>

        </div>
      </div>

      {error && <p className="home-error" role="status">{showingPreview ? "Learning server is unavailable. Showing a lesson preview." : error}</p>}

      <div className="home-dashboard">
        <div className="home-dashboard__main">
          <section className="quest-map-panel" aria-labelledby="main-quest-title">
            <div className="quest-map-panel__header">
              <h2 id="main-quest-title"><span aria-hidden="true">⚑</span> {t("Main Quest")}</h2>
              <p><LocalText>Build your blockchain foundations one lesson at a time.</LocalText></p>
              <div className="quest-map-panel__progress">
                <strong>Progress: {progressPercent}%</strong>
                <span className="quest-map-panel__track"><span style={{ width: `${progressPercent}%` }} /></span>
              </div>
            </div>
            <div className="quest-map-panel__landscape">
              <ul className="quest-map-panel__lessons quest-map-panel__featured">
                {renderMapLessons(visibleLessons.slice(0, 2), 0)}
              </ul>
              <span className="quest-map-panel__stamp" aria-hidden="true"><LocalText>MAIN QUEST</LocalText></span>
            </div>
            {visibleLessons.length > 2 && <details className="quest-continuation" open={nextLessonIndex >= 2 || undefined}>
              <summary>More chapters <span>{visibleLessons.length - 2} lessons</span></summary>
              <ul className="quest-map-panel__lessons">{renderMapLessons(visibleLessons.slice(2), 2)}</ul>
            </details>}
          </section>

          <ArcadeBanner />

          <section className="side-quests" aria-labelledby="side-quests-title">
            <div className="side-quests__heading">
              <h2 id="side-quests-title"><span aria-hidden="true">✥</span> {t("Side Quests")}</h2>
              <p><LocalText>Explore specialized crypto topics and plan your next learning route.</LocalText></p>
              <span className="side-quests__stamp" aria-hidden="true"><LocalText>CHAPTER ROUTES</LocalText></span>
            </div>
            <div className="side-quests__grid">
              {electiveRoutes.map((route) => (
                <article className="side-quest" key={route.scene}>
                  <div className={`side-quest__art side-quest__art--${route.scene}`} aria-hidden="true" />
                  <div className="side-quest__copy">
                    <h3><LocalText>{route.title}</LocalText></h3>
                    <p><LocalText>{route.description}</LocalText></p>
                    {(() => {
                      const target = catalog.find((item) => item.path_key === route.scene);
                      return target ? <Link to={`/lessons/${target.id}`}><LocalText>Open path →</LocalText></Link>
                        : <span>🔒 {t("Coming soon")}</span>;
                    })()}
                  </div>
                </article>
              ))}
            </div>
          </section>
          <WorldEntrance />
        </div>

        <aside className="quest-guide" aria-labelledby="home-guide-title">
          <h2 id="home-guide-title">✦ {t("B’s Guide")}</h2>
          <div className="quest-guide__scene">
            <img src="/images/night-guide.png" alt="Mr. B sitting with his lantern" />
          </div>
          <div className="quest-guide__message">
            <strong>{nextLesson ? "You’re doing great!" : lessons.length ? "Quest complete!" : "Welcome, Explorer!"}</strong>
            <p>{nextLesson
              ? "Keep going! Every lesson brings you closer to mastering the blockchain basics."
              : lessons.length ? "Main Quest cleared. I expected nothing less. Mostly." : "Your learning adventure starts with the first lesson."}</p>
          </div>
          <div className="quest-guide__progress">
            <strong>▥ {t("Course progress")}</strong>
            <span className="quest-map-panel__track"><span style={{ width: `${progressPercent}%` }} /></span>
            <p>{completedCount} of {lessons.length} lessons completed</p>
          </div>
          <HomeLoadoutCard/>
          {nextLesson && <Link className="quest-guide__next" to={`/lessons/${nextLesson.id}`}><LocalText>Continue quest →</LocalText></Link>}
        </aside>
      </div>
      <div className="quest-world-footer" aria-hidden="true" />
    </section>
  );
}