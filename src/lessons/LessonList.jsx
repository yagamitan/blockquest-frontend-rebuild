import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

const API = import.meta.env.VITE_API;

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

  return (
    <section className="lesson-page">
      <div className="welcome-banner">
        <div>
          <h1 className="page-title">BlockQuest</h1>
          <p className="page-subtitle">
            Welcome aboard, new recruit!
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

      <section className="course-progress">
        <h2>Course progress</h2>
        <p>
          {completedCount} of {lessons.length} lessons completed
        </p>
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
        <p>{progressPercent}% complete</p>
      </section>

      {error && <p role="alert">{error}</p>}

      <ul className="lesson-list">
        {lessons.map((lesson, index) => (
          <li
            className={`lesson-card${isLessonUnlocked(index) ? "" : " lesson-card--locked"}`}
            key={lesson.id}
          >
            <p className="lesson-step">Lesson {index + 1}</p>
            <h2>
              {isLessonUnlocked(index) ? (
                <Link to={`/lessons/${lesson.id}`}>{lesson.title}</Link>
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
            {isLessonUnlocked(index) ? (
              <Link className="lesson-card__action" to={`/lessons/${lesson.id}`}>
                Open lesson <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <p className="lesson-status lesson-status--locked">
                🔒 Pass the previous lesson exam to unlock this chapter.
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
