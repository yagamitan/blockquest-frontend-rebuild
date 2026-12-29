import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/auth-context";
import "./explorer-platform.css";

const API = import.meta.env.VITE_API;

export default function AdminPage() {
  const { token, isAdmin } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [lesson, setLesson] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const headers = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
  useEffect(() => {
    if (!isAdmin) return;
    fetch(API + "/admin/lessons", { headers: {Authorization:"Bearer "+token} }).then((response) => {
      if (!response.ok) throw new Error("Could not load the admin desk.");
      return response.json();
    }).then(setLessons).catch((error) => setMessage(error.message));
  }, [isAdmin, token]);
  async function open(id) {
    setBusy(true); setMessage("");
    try {
      const response = await fetch(API + "/admin/lessons/" + id, { headers });
      if (!response.ok) throw new Error("Could not open lesson.");
      setLesson(await response.json());
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  async function save(event) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch(API + "/admin/lessons/" + lesson.id, {
        method: "PUT", headers, body: JSON.stringify(lesson),
      });
      if (!response.ok) throw new Error(await response.text());
      setMessage("Lesson and quiz saved.");
      setLessons(lessons.map((item) => item.id === lesson.id ? { ...item, title: lesson.title, category: lesson.category } : item));
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  if (!isAdmin) return <section className="feature-page"><h1>Administrator desk</h1><p>Administrator access required.</p></section>;
  return <section className="feature-page">
    <p className="feature-kicker">BLOCKQUEST · ADMINISTRATOR</p><h1>Admin Desk</h1>
    <p><Link to="/news/manage">Manage news articles →</Link></p>
    {message && <p role="status">{message}</p>}
    <h2>Course library</h2>
    <div className="news-actions">{lessons.map((item) => <button key={item.id} disabled={busy} onClick={() => open(item.id)}>{item.title}</button>)}</div>
    {lesson && <form className="news-editor" onSubmit={save}>
      <h2>Edit lesson</h2>
      {["title", "category", "summary", "content"].map((field) => <label key={field}>{field}
        {field === "content" ? <textarea rows={18} required value={lesson[field]} onChange={(e) => setLesson({ ...lesson, [field]: e.target.value })} />
          : <input required value={lesson[field]} onChange={(e) => setLesson({ ...lesson, [field]: e.target.value })} />}
      </label>)}
      <h3>Quiz questions</h3>
      {lesson.questions.map((question, index) => <fieldset key={question.id}>
        <legend>Question {index + 1}</legend>
        {["prompt", "option_a", "option_b", "option_c", "explanation"].map((field) => <label key={field}>{field}
          <input required value={question[field]} onChange={(e) => setLesson({ ...lesson, questions: lesson.questions.map((q, i) => i === index ? { ...q, [field]: e.target.value } : q) })} />
        </label>)}
        <label>Correct option<select value={question.correct_option} onChange={(e) => setLesson({ ...lesson, questions: lesson.questions.map((q, i) => i === index ? { ...q, correct_option: e.target.value } : q) })}>
          {["A","B","C"].map((option) => <option key={option}>{option}</option>)}
        </select></label>
      </fieldset>)}
      <button disabled={busy}>Save lesson</button>
    </form>}
  </section>;
}
