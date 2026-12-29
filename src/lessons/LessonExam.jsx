import { useTranslatedLesson, useLanguage } from "../language/LanguageContext";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";

const API = import.meta.env.VITE_API;

export default function LessonExam() {
  const { id } = useParams();
  const { token, logout } = useAuth();
  const [rawLesson, setLesson] = useState(null);
  const lesson = useTranslatedLesson(rawLesson);
  const { t } = useLanguage();
  const [nextLessonId, setNextLessonId] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loadingError, setLoadingError] = useState("");
  const questionListRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);
  useEffect(() => {
    const controller = new AbortController();
    setLesson(null);
    setLoadingError("");

    async function loadExam() {
      try {
        const [lessonResponse, lessonsResponse] = await Promise.all([
          fetch(`${API}/lessons/${id}`, {
            signal: controller.signal,
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }),
          fetch(`${API}/lessons`, { signal: controller.signal }),
        ]);

        if (lessonResponse.status === 403) throw new Error(token ? "Complete the previous lesson exam in this path to unlock this chapter." : "Register to unlock the rest of this learning path.");
        if (!lessonResponse.ok || !lessonsResponse.ok) {
          throw new Error("Could not load this challenge.");
        }

        const [lessonData, lessons] = await Promise.all([
          lessonResponse.json(),
          lessonsResponse.json(),
        ]);
        if (!Array.isArray(lessonData.questions) || lessonData.questions.length !== 10) {
          throw new Error(
            `This chapter needs 10 exam questions, but the backend returned ${lessonData.questions?.length ?? 0}. Please try again later.`,
          );
        }
        const pathLessons = lessons.filter((item) => (item.path_key || "main") === (lessonData.path_key || "main"));
        const currentIndex = pathLessons.findIndex((item) => item.id === lessonData.id);
        setLesson(lessonData);
        setNextLessonId(pathLessons[currentIndex + 1]?.id ?? null);
      } catch (loadError) {
        if (loadError.name !== "AbortError") setLoadingError(loadError.message);
      }
    }

    loadExam();
    return () => controller.abort();
  }, [id, token]);

  const questions = lesson?.questions ?? [];

  function handleRetry() {
    setSelectedOptions({});
    setError("");
    setResult(null);
    questionListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit() {
    setError("");
    setResult(null);

    if (questions.some((question) => !selectedOptions[question.id])) {
      setError("Answer every question before submitting.");
      return;
    }

    try {
      const response = await fetch(`${API}/lessons/${id}/quiz`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          answers: questions.map((question) => ({
            questionId: question.id,
            selectedOption: selectedOptions[question.id],
          })),
        }),
      });

      if (response.status === 401) {
        logout();
        setError("Your session expired. Log in again to save your progress.");
        return;
      }
      if (!response.ok) {
        throw new Error("Could not submit your answers. Please try again.");
      }

      const examResult = await response.json();
      setResult(examResult);
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  if (loadingError) {
    return (
      <article className="lesson-detail-page lesson-exam-page">
        <section className="exam-load-error" role="alert">
          <p className="quiz-kicker">CHECKPOINT UNAVAILABLE</p>
          <h1>The questions did not make it through the portal.</h1>
          <p>{t(loadingError)}</p>
          <Link className="exam-launch__button" to={`/lessons/${id}`}>
            Back to the lesson <span aria-hidden="true">→</span>
          </Link>
        </section>
      </article>
    );
  }
  if (!lesson) return <p>Preparing the boss battle...</p>;

  const passingScore = 6;
  const answeredCount = Object.keys(selectedOptions).length;

  return (
    <article className="lesson-detail-page lesson-exam-page">
      <p>
        <Link className="back-to-lessons" to={`/lessons/${id}`}>
          ← Back to lesson
        </Link>
      </p>
      <section className="quick-check">
        <div className="quiz-heading">
          <p className="quiz-kicker">BOSS BATTLE</p>
          <h1>{lesson.title}: {t("Final Challenge")}</h1>
          <p>
            10 questions. Get at least {passingScore} right to clear the boss. {token ? "Your next chapter will unlock." : "Register to unlock the rest of the path."}
          </p>
          <div className="quiz-progress-row">
            <span>{answeredCount} of {questions.length} answered</span>
            <progress value={answeredCount} max={questions.length} aria-label="Exam answers completed" />
          </div>
        </div>

        <div className="quiz-question-list" ref={questionListRef}>
          {questions.map((question, index) => (
            <fieldset className="quiz-question" key={question.id}>
              <legend>
                <span className="quiz-question-number">CASE {String(index + 1).padStart(2, "0")}</span>
                <span>{question.prompt}</span>
              </legend>
              {[
                ["A", question.option_a],
                ["B", question.option_b],
                ["C", question.option_c],
              ].map(([option, text]) => (
                <label className="quiz-option" key={option}>
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={selectedOptions[question.id] === option}
                    disabled={Boolean(result)}
                    onChange={(event) => {
                      setResult(null);
                      setError("");
                      setSelectedOptions({
                        ...selectedOptions,
                        [question.id]: event.target.value,
                      });
                    }}
                  />{" "}
                  <span className="quiz-option-letter" aria-hidden="true">{option}</span>
                  <span>{text}</span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>

        {!token && (
          <p className="quiz-login-note">
            Guest results are temporary. <Link to="/login">Log in</Link> to save progress.
          </p>
        )}
        <button className="quiz-submit" type="button" onClick={handleSubmit} disabled={Boolean(result)}>
          Lock in my answers
        </button>
        {error && <p className="quiz-error" role="alert">{error}</p>}

        {result && (
          <div
            className={`quiz-results ${result.completed ? "quiz-results--passed" : "quiz-results--retry"}`}
            role="status"
            aria-live="polite"
            ref={resultRef}
          >
            <div className="quiz-results__header">
              <img
                className="quiz-results__mascot"
                src={result.completed ? "/images/mr-b-boss-win.png" : "/images/mr-b-boss-rematch.png"}
                alt={result.completed ? "Mr. B celebrates your win." : "Mr. B playfully encourages you to try again."}
              />
              <div className="quiz-results__summary">
                <p className="quiz-results-score">
                  You got {result.score} of {result.total} questions correct.
                </p>
                <p className="quiz-results__dialogue">
                  <strong>Mr. B:</strong>{" "}
                  {result.completed
                    ? "You passed! Look at you, defeating the boss. I’d take all the credit, but I’m feeling generous today—99% is enough."
                    : "That score is now permanently on the record. Good thing your dignity is still off-chain. Review the clues and rematch; my legend depends on you."}
                </p>
                {result.completed ? (
                  <p className="quiz-win">{token ? "Chapter cleared! The next lesson is unlocked." : "Guest challenge complete. Log in to save future results."}</p>
                ) : (
                  <>
                    <p className="quiz-retry">
                      You need at least {result.passingScore} correct answers to clear the boss. Review the missed answers below, then request a rematch.
                    </p>
                    <button className="quiz-submit" type="button" onClick={handleRetry}>
                      Rematch the boss
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="quiz-answer-review">
              {result.results.map((answer, index) => {
                const question = questions.find((item) => item.id === answer.questionId);
                if (!question) return null;

                const optionText = {
                  A: question.option_a,
                  B: question.option_b,
                  C: question.option_c,
                };

                return (
                  <article
                    className={`quiz-answer-review__item ${answer.correct ? "quiz-answer-review__item--correct" : "quiz-answer-review__item--incorrect"}`}
                    key={answer.questionId}
                  >
                    <h2>Question {index + 1}: {answer.correct ? "Correct" : "Incorrect"}</h2>
                    <p>{question.prompt}</p>
                    {!answer.correct && (
                      <p><strong>Your answer:</strong> {selectedOptions[answer.questionId]} — {optionText[selectedOptions[answer.questionId]]}</p>
                    )}
                    <p><strong>Correct answer:</strong> {answer.correctOption} — {optionText[answer.correctOption]}</p>
                    <p><strong>Why:</strong> {answer.explanation}</p>
                  </article>
                );
              })}
            </div>

            {result.completed ? (
              token && nextLessonId ? (
                <Link className="lesson-card__action" to={`/lessons/${nextLessonId}`}>
                  Start next chapter <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <Link className="lesson-card__action" to="/">
                  Back to lessons <span aria-hidden="true">→</span>
                </Link>
              )
            ) : null}
          </div>
        )}
      </section>
    </article>
  );
}
