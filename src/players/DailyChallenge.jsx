import { LocalText } from "../language/LanguageContext";
import { useEffect, useState } from "react";
import "./daily-challenge.css";

const API = import.meta.env.VITE_API;

export default function DailyChallenge({ token }) {
  const [challenge, setChallenge] = useState(null);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    setChallenge(null);
    setAnswers({});
    setResults(null);
    setMessage("");
    fetch(API + "/daily", { headers: { Authorization: "Bearer " + token }, signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load the daily challenge.");
        return response.json();
      }).then(setChallenge).catch((error) => {
        if (error.name !== "AbortError") setMessage(error.message);
      });
    return () => controller.abort();
  }, [token, refresh]);

  async function submit() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(API + "/daily/claim", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ day: challenge.day, answers: challenge.questions.map((_, i) => answers[i]) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not submit the challenge.");
      setResults(data.results);
      if (data.claimed) {
        setChallenge({ ...challenge, claimed: true });
        setMessage("Challenge cleared! +" + data.coins + " coins added to your purse.");
      } else setMessage("Review the clues and try again. Get all three right to earn the reward.");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  if (!token) return null;
  return <section className="daily-challenge">
    <p className="feature-kicker"><LocalText>DAILY FIELD MISSION · UTC</LocalText></p>
    <h2><LocalText>Daily Challenge</LocalText></h2>
    {message && <p role="status">{message}</p>}
    {!challenge ? <p>{message ? "Refresh to try again." : "Loading today's mission..."}</p> : <>
      <p>{challenge.day} · Three clues · {challenge.reward} coins</p>
      {challenge.claimed ? <p className="daily-cleared">✓ Today&apos;s reward is claimed. A new mission arrives at 00:00 UTC.</p> : <>
        {challenge.questions.map((question, index) => <fieldset key={index}>
          <legend>{index + 1}. {question.prompt}</legend>
          {question.options.map((option, choice) => <label key={choice}>
            <input type="radio" name={"daily-" + index} checked={answers[index] === choice}
              onChange={() => setAnswers({ ...answers, [index]: choice })} /> {option}
          </label>)}
          {results && <p>{results[index].correct ? "Correct. " : "Try again. "}{results[index].explanation}</p>}
        </fieldset>)}
        <button disabled={busy || Object.keys(answers).length !== 3} onClick={submit}><LocalText>Check mission</LocalText></button>
      </>}
    </>}
    <button className="daily-refresh" onClick={() => setRefresh((n) => n + 1)} disabled={busy}>Refresh mission</button>
  </section>;
}
