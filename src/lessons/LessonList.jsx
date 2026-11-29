import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

const API = import.meta.env.VITE_API;

export default function LessonList() {
  const { token } = useAuth();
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
          throw new Error("Could not load learning progress.");
        }
        const data = await response.json();
        setProgress(data);
      } catch (error) {
        setError(error.message);
      }
    }
    loadProgress();
  }, [token]);

  const completedCount = lessons.filter((lesson) =>
    progress.some((item) => item.lesson_id === lesson.id && item.completed),
  ).length;

  const progressPercent = lessons.length
    ? Math.round((completedCount / lessons.length) * 100)
    : 0;

  return (
    <section className="lesson-page">
      <div className="welcome-banner">
        <div>
          <h1 className="page-title">BlockQuest</h1>
          <p className="page-subtitle">
            Pick a lesson and build your crypto knowledge one block at a time.
          </p>
        </div>
        <img
          className="welcome-banner__mascot"
          src="/images/blockquest-mascot.png"
          alt="BlockQuest mascot"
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
          <li className="lesson-card" key={lesson.id}>
            <p className="lesson-step">Lesson {index + 1}</p>
            <h2>
              <Link to={`/lessons/${lesson.id}`}>{lesson.title}</Link>
            </h2>
            <p className="lesson-category">{lesson.category}</p>
            <p className="lesson-summary">{lesson.summary}</p>
            {progress.some(
              (item) => item.lesson_id === lesson.id && item.completed,
            ) && (
              <p className="lesson-status lesson-status--completed">
                ✅️ Completed
              </p>
            )}
            {progress.some(
              (item) => item.lesson_id === lesson.id && !item.completed,
            ) && (
              <p className="lesson-status lesson-status--in-progress">
                🟡 In progress
              </p>
            )}
            <Link className="lesson-card__action" to={`/lessons/${lesson.id}`}>
              Open lesson <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
