import { LocalText } from "../language/LanguageContext";
import TrainingArena from "./TrainingArena";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/auth-context";

const API = import.meta.env.VITE_API;

export default function QuestPage({ challenges = false }) {
  const { token, isAdmin } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal, headers: token ? { Authorization: "Bearer " + token } : {} };
    async function load() {
      try {
        const response = await fetch(API + "/lessons", options);
        if (!response.ok) throw new Error("Could not load quests.");
        setLessons(await response.json());
        if (token) {
          const result = await fetch(API + "/lessons/progress", options);
          if (!result.ok) throw new Error("Please log in again.");
          setProgress(await result.json());
        }
      } catch (failure) { if (failure.name !== "AbortError") setError(failure.message); }
    }
    load();
    return () => controller.abort();
  }, [token]);

  return <section className="feature-page">
    <p className="feature-kicker"><LocalText>BLOCKQUEST · QUEST BOARD</LocalText></p>
    <h1>{challenges ? "Chapter Challenges" : "Quest Journal"}</h1>
    <p>{challenges ? "Test your chapter knowledge at each final gate." : "Track the chapters in your learning path."}</p>
    {error && <p role="alert">{error}</p>}
    {!token && <p><Link to="/login"><LocalText>Log in</LocalText></Link> to save progress and unlock chapters.</p>}
    {challenges && <TrainingArena mode="challenge" />}
    <div className="feature-grid">{lessons.map((lesson, index) => {
      const complete = (id) => progress.some((p) => p.lesson_id === id && p.completed);
      const done = complete(lesson.id);
      const unlocked = isAdmin || lessons.slice(0, index).filter((previous) => (previous.path_key || "main") === (lesson.path_key || "main")).every((previous) => complete(previous.id));
      return <article className="feature-card" key={lesson.id}>
        <p className="feature-kicker">Chapter {lessons.filter(item => item.path_key === lesson.path_key).findIndex(item => item.id === lesson.id) + 1} · {lesson.path_key}</p><h2>{lesson.title}</h2>
        <p>{lesson.summary}</p><p>{done ? "Completed" : unlocked ? "Available" : "Locked"}</p>
        {unlocked && (!challenges || token) ?
          <Link to={"/lessons/" + lesson.id + (challenges ? "/exam" : "")}>
            {challenges ? "Enter final gate" : "Open chapter"} →
          </Link> : <span><LocalText>Complete earlier chapters to unlock.</LocalText></span>}
      </article>;
    })}</div>
    <Link to="/"><LocalText>← Back to Main Quest</LocalText></Link>
  </section>;
}
