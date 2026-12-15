import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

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
    scene: "wallets",
    title: "Wallets & Safety",
    description:
      "Understand public and private keys, hot and cold wallets, and common crypto scams.",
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
  const { token, logout } = useAuth();
  const [progress, setProgress] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLessons() {
      try {
        const response = await fetch(`${API}/lessons`);

        if (!response.ok) {
          throw new Error("Could not load lessons.");
        }

        const data = await response.json();
        setLessons(data);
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
    return index === 0 || lessons
      .slice(0, index)
      .every((lesson) => progressByLessonId.get(lesson.id));
  }

  const nextLessonIndex = lessons.findIndex(
    (lesson, index) =>
      isLessonUnlocked(index) && !progressByLessonId.get(lesson.id),
  );
  const nextLesson = lessons[nextLessonIndex];

  return (
    <section className="lesson-page lesson-home">
      <div className="welcome-banner">
        <div>
          <p className="welcome-banner__eyebrow">YOUR FIRST CRYPTO QUEST</p>
          <h1 className="page-title">Welcome to BlockQuest!</h1>
          <p className="page-subtitle">
            A crypto learning RPG for beginners.
          </p>
          <p className="welcome-banner__dialogue">
            <strong>Mr. B:</strong> I&apos;m your blockchain guide. I&apos;ll explain the
            blocks; you keep your private keys away from strangers. Deal?
          </p>
        </div>
        <img
          className="welcome-banner__mr-b"
          src="/images/mr-b.png"
          alt="Mr. B, your blockchain guide"
        />
      </div>

      <div className="home-dashboard">
        <div className="home-dashboard__main">
          {error && <p role="alert">{error}</p>}

          <section className="course-section course-section--main">
            <div className="main-quest-map">
              <div className="course-section__intro">
              <h2>Main Quest</h2>
              <p>Build your blockchain foundations one lesson at a time.</p>
              <div className="main-quest-progress">
                <span>Quest progress</span>
                <strong>{progressPercent}%</strong>
                <div className="main-quest-progress__track">
                  <span style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
            </div>
              <ul className="lesson-list">
                {lessons.map((lesson, index) => (
                  <li
                    className={`lesson-card${
                      isLessonUnlocked(index) ? "" : " lesson-card--locked"
                    }${
                      progressByLessonId.get(lesson.id)
                        ? " lesson-card--completed"
                        : ""
                    }${
                      isLessonUnlocked(index) &&
                      !progressByLessonId.has(lesson.id)
                        ? " lesson-card--ready"
                        : ""
                    }`}
                    key={lesson.id}
                  >
                    <p className="lesson-step">Lesson {index + 1}</p>
                    <h2>
                      {isLessonUnlocked(index) ? (
                        <Link to={`/lessons/${lesson.id}`}>
                          {lesson.title}
                        </Link>
                      ) : (
                        <span>{lesson.title}</span>
                      )}
                    </h2>
                    <p className="lesson-category">{lesson.category}</p>
                    <p className="lesson-summary">{lesson.summary}</p>
                    {progressByLessonId.get(lesson.id) && (
                      <p className="lesson-status lesson-status--completed">
                        ✅️ Completed
                      </p>
                    )}
                    {progressByLessonId.has(lesson.id) &&
                      !progressByLessonId.get(lesson.id) && (
                        <p className="lesson-status lesson-status--in-progress">
                          🟡 In progress
                        </p>
                      )}
                    {isLessonUnlocked(index) &&
                      !progressByLessonId.has(lesson.id) && (
                        <p className="lesson-status lesson-status--ready">
                          ✨ Ready to start
                        </p>
                      )}
                    {isLessonUnlocked(index) ? (
                      <Link
                        className={`lesson-card__action${
                          progressByLessonId.get(lesson.id)
                            ? " lesson-card__action--review"
                            : ""
                        }`}
                        to={`/lessons/${lesson.id}`}
                      >
                        {progressByLessonId.get(lesson.id)
                          ? "Review lesson"
                          : "Start lesson"} {" "}
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      <p className="lesson-status lesson-status--locked">
                        🔒 Pass the previous lesson exam to unlock this chapter.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="course-section">
            <div className="course-section__intro">
              <h2>Side Quests</h2>
              <p>Explore more crypto topics and discover new learning paths.</p>
            </div>

            <div className="route-grid">
              {electiveRoutes.map((route) => (
                <article className="route-card" key={route.title}>
                  <span
                    className={`route-card__art-wrap route-card__scene route-card__scene--${route.scene}`}
                    aria-hidden="true"
                  />
                  <div className="route-card__content">
                    <h3>{route.title}</h3>
                    <p>{route.description}</p>
                    <p className="route-card__hint">🔒 Coming soon</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="home-guide" aria-labelledby="home-guide-title">
          <div className="home-guide__heading">
            <span aria-hidden="true">✦</span>
            <h2 id="home-guide-title">B&apos;s Guide</h2>
          </div>
          <div className="home-guide__scene">
            <img
              className="home-guide__mascot"
              src="/images/mr-b-boss-win.png"
              alt="Mr. B celebrates your progress"
            />
          </div>
          <p className="home-guide__quote">
            <strong>Mr. B:</strong> {nextLesson
              ? "Your next checkpoint is ready. Try not to look too impressed."
              : "Main Quest cleared. I expected nothing less. Mostly."}
          </p>

          {nextLesson ? (
            <Link
              className="home-guide__next"
              to={`/lessons/${nextLesson.id}`}
            >
              <span>Next checkpoint</span>
              <strong>{nextLesson.title}</strong>
              <span className="home-guide__next-action">
                Continue quest <span aria-hidden="true">→</span>
              </span>
            </Link>
          ) : (
            <p className="home-guide__complete">All main lessons cleared!</p>
          )}

          <section className="course-progress home-guide__progress">
            <div className="course-progress__summary">
              <h2>Course progress</h2>
              <p>{completedCount} of {lessons.length} lessons completed</p>
            </div>
            <div
              className="course-progress__track"
              role="progressbar"
              aria-label="Course progress"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="course-progress__fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="course-progress__percent">
              {progressPercent}% complete
            </p>
          </section>
        </aside>

        <img
          className="home-dashboard__compass"
          src="/images/quest-compass.svg"
          alt=""
        />
      </div>
    </section>
  );
}
