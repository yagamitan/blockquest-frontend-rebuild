import { useTranslatedLesson, useLanguage } from "../language/language-hooks";
import FounderCameo from "../players/FounderCameo";
import StoryComic from "./StoryComic";
import ChapterComics from "./ChapterComics";
import CompanionComic from "./CompanionComic";
import FirstChapterComics from "./FirstChapterComics";
import InkStrip from "./InkStrip";
import CompanionNotes from "./CompanionNotes";
import MainStoryComic, { SceneLoading } from "./MainStoryComic";
import FieldInsight from "./FieldInsight";
import ConceptLab from "./ConceptLab";
import QuestDiagram from "./QuestDiagram";
import "./quest-diagram.css";
import { branchScenes } from "./branchScenes";
import BlockchainDiagram from "./BlockchainDiagram";
import { tokenomicsScenes, walletScenes } from "./walletScenes";
import { blockchainScenes } from "./blockchainScenes";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/auth-context";
import { Link, useParams, useSearchParams } from "react-router";

const API = import.meta.env.VITE_API;

const lessonComics = {
  0: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-01.png",
      alt: "Sean asks Mr. B whether paying by phone is cryptocurrency.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-02.png",
      alt: "Sean asks whether arcade game gems are cryptocurrency, and Mr. B explains that the arcade controls their ledger.",
    },
  ],
  1: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-03-v2.png",
      alt: "Sean asks who records a bank transfer as Mr. B points to one bank ledger.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-04.png",
      alt: "Sean and Mr. B explore a neon network observatory where many computers check a shared ledger.",
    },
  ],
  2: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-05.png",
      alt: "Sean reaches toward a crypto asset beside linked blockchain records as Mr. B explains their different roles.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-06.png",
      alt: "Sean and Mr. B visit a private records archive that uses linked data without a public crypto asset.",
    },
  ],
  3: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-07.png",
      alt: "Mr. B introduces Nori, the network scout, as they inspect a public ledger together.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-08.png",
      alt: "Nori, Sean, and Mr. B compare visibility, participation, and shared control from above a holographic clue table.",
    },
  ],
  4: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-09.png",
      alt: "Sean asks whether ETH is Ethereum's native coin as Mr. B points to the network core.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-10.png",
      alt: "Sean and Mr. B look at tokens issued by smart contracts on an existing network.",
    },
  ],
  5: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-11.png",
      alt: "Sean, Mr. B, and Nori compare game gems at the cafe table after cake and coffee.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-12.png",
      alt: "Sean, Mr. B, and Nori inspect a public transaction record in an old records archive.",
    },
  ],
  6: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-13.png",
      alt: "The team discusses how a public ledger can reveal transaction history at a rainy train station.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-14.png",
      alt: "Mr. B explains that an accurate record does not guarantee a safe or valuable deal.",
    },
  ],
  7: [
    {
      src: "/images/lessons/crypto-lesson-01-scene-15.png",
      alt: "Sean, Mr. B, and Nori review ledger, blockchain, coin, and token clues in a rooftop greenhouse.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-16.png",
      alt: "Sean, Mr. B, and Nori celebrate clearing the first quest as Mr. B guards his cake.",
    },
    {
      src: "/images/lessons/crypto-lesson-01-scene-17.png",
      alt: "A dramatic manga-style teaser points the team toward the next quest: how a blockchain works.",
    },
  ],
};

const keyTermsByLesson = {
  4: [
    [{ term: "Tokenomics", meaning: "The study of token supply, distribution and incentives." }],
    [{ term: "Market cap", meaning: "Price multiplied by circulating supply." }],
    [{ term: "Total supply", meaning: "Existing units after permanent burns." }, { term: "Maximum supply", meaning: "A protocol-defined upper limit, when one exists." }],
    [{ term: "FDV", meaning: "A valuation estimate using a broader supply figure." }],
    [{ term: "Unlock", meaning: "The release of previously restricted tokens." }],
    [{ term: "Liquidity", meaning: "How easily an asset can trade without a large price change." }],
    [{ term: "Emissions", meaning: "New tokens released under a network's rules." }],
    [{ term: "Slippage", meaning: "The difference between expected and actual execution price." }],
  ],
  3: [
    [{ term: "Wallet", meaning: "Software or hardware that helps manage keys and authorize transactions." }],
    [{ term: "Private key", meaning: "A secret used to sign transactions." }, { term: "Address", meaning: "A destination used to receive assets on a supported network." }],
    [{ term: "Recovery phrase", meaning: "A backup that may restore wallet keys. Keep it secret and offline." }],
    [{ term: "Cold storage", meaning: "Keeping signing keys offline." }],
    [{ term: "Custody", meaning: "Who controls the keys needed to authorize transactions." }],
    [{ term: "Gas", meaning: "A measure of computational work on Ethereum." }],
    [{ term: "Token approval", meaning: "Permission for a contract to spend tokens under specified limits." }],
    [{ term: "Network", meaning: "The blockchain where a transaction is submitted and recorded." }],
  ],

  1: [
    [
      { term: "Digital payment", meaning: "A payment sent electronically. A bank may still control and record it." },
      { term: "Cryptocurrency", meaning: "A digital asset whose transfers follow a crypto network's rules." },
    ],
    [
      { term: "Ledger", meaning: "An organized record of payments, ownership, or other activity." },
      { term: "Node", meaning: "A computer that runs network software and checks activity against its rules." },
    ],
    [
      { term: "Blockchain", meaning: "A ledger that groups records into linked blocks." },
      { term: "Hash", meaning: "A short digital fingerprint that helps reveal changes to data." },
    ],
    [
      { term: "Public", meaning: "Records can be inspected, depending on the network's design." },
      { term: "Permissionless", meaning: "People can try to participate by following the network's rules." },
      { term: "Decentralized", meaning: "Control and decisions are shared across participants." },
    ],
    [
      { term: "Native coin", meaning: "An asset built into a network's own protocol, such as ETH on Ethereum." },
      { term: "Token", meaning: "An asset created on an existing network, often by a smart contract." },
      { term: "Gas fee", meaning: "A fee paid to process an action on a network such as Ethereum." },
    ],
    [
      { term: "Issuer", meaning: "A person, organization, or program that creates or distributes an asset." },
      { term: "Transferability", meaning: "Whether an asset can move between users or beyond its original service." },
    ],
    [
      { term: "Transparency", meaning: "How much network activity people can inspect." },
      { term: "Confirmation time", meaning: "How long a transaction takes to be accepted under a network's rules." },
      { term: "Irreversible", meaning: "A transaction may be difficult or impossible to undo after it is confirmed." },
    ],
  ],
  2: [
    [{ term: "Transaction", meaning: "A request to change network state, authorized under the network's rules." }, { term: "Pending", meaning: "Submitted but not yet included in an accepted block." }],
    [{ term: "Block", meaning: "A group of transactions and related data." }, { term: "Validator", meaning: "A participant that helps check or propose blocks under a proof-of-stake protocol." }],
    [{ term: "Hash", meaning: "A fingerprint calculated from data." }, { term: "Previous block hash", meaning: "A reference linking a block to its predecessor." }],
    [{ term: "Confirmation", meaning: "Evidence of inclusion under a network's rules." }, { term: "Finality", meaning: "A network-defined state in which reversal is difficult or requires exceptional conditions." }],
    [{ term: "Consensus", meaning: "Rules for agreeing on an accepted history." }, { term: "Proof of stake", meaning: "A consensus approach involving committed assets and validators." }],
    [{ term: "Gas", meaning: "A measure of computational work on Ethereum." }, { term: "Fee", meaning: "The cost of processing a transaction." }],
    [{ term: "Block explorer", meaning: "A tool for viewing public network data." }, { term: "Transaction hash", meaning: "An identifier used to look up a transaction." }],
    [{ term: "Transaction status", meaning: "The network's reported stage or result for a transaction." }],
  ],
};

function renderInlineMarkdown(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) {
      return (
        <a key={index} href={link[2]} target="_blank" rel="noreferrer">
          {link[1]}
        </a>
      );
    }

    return part;
  });
}

function renderLessonContent(content, section, total, briefingLabel) {
  const [firstLine, ...remainingLines] = content.split("\n");
  const heading = firstLine.startsWith("## ") ? firstLine.slice(3) : null;
  const body = heading ? remainingLines.join("\n") : content;
  const paragraphs = body
    .split(/\n\n+/)
    .map((paragraph) => paragraph.replace(/\n/g, " ").trim())
    .filter(Boolean);

  return (
    <section className="lesson-reading-card">
      <div className="reading-card-meta"><span>✦ {briefingLabel}</span><span>{String(section + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span></div>
      {heading && <h2>{heading}</h2>}
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{renderInlineMarkdown(paragraph)}</p>
      ))}
    </section>
  );
}

export default function LessonDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [rawLesson, setLesson] = useState(null);
  const lesson = useTranslatedLesson(rawLesson);
  const { t } = useLanguage();
  const [error, setError] = useState("");
  const { token, logout, isAdmin } = useAuth();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [accessChecked, setAccessChecked] = useState(false);
  const [lockedBy, setLockedBy] = useState(null);
  const reviewMode = searchParams.get("review") === "1";
  const reviewScore = searchParams.get("score");
  const reviewTotal = searchParams.get("total");

  useEffect(() => {
    const controller = new AbortController();
    setLesson(null);
    setError("");
    setSectionIndex(0);
    setAccessChecked(false);
    setLockedBy(null);

    async function loadLesson() {
      try {
        const [response, courseResponse, progressResponse] = await Promise.all([
          fetch(`${API}/lessons/${id}`, {
            signal: controller.signal,
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }),
          fetch(`${API}/lessons`, { signal: controller.signal }),
          token
            ? fetch(`${API}/lessons/progress`, {
                headers: { Authorization: `Bearer ${token}` },
                signal: controller.signal,
              })
            : Promise.resolve(null),
        ]);

        if (response.status === 403 && !token) {
          setError("trial-locked");
          return;
        }
        if (response.status === 403 && token) {
          setError("chapter-locked");
          return;
        }
        if (!response.ok) {
          throw new Error("Could not load this lesson.");
        }
        if (!courseResponse.ok) {
          throw new Error("Could not check chapter access.");
        }
        if (progressResponse && !progressResponse.ok) {
          if (progressResponse.status === 401) {
            logout();
            throw new Error("Log in again to check your lesson progress.");
          }
          throw new Error("Could not check lesson progress.");
        }

        const [data, course, progress] = await Promise.all([
          response.json(),
          courseResponse.json(),
          progressResponse ? progressResponse.json() : Promise.resolve([]),
        ]);
        const pathCourse = course.filter((item) => (item.path_key || "main") === (data.path_key || "main"));
        const courseIndex = pathCourse.findIndex((item) => item.id === data.id);
        const completedIds = new Set(
          progress.filter((item) => item.completed).map((item) => item.lesson_id),
        );
        const firstIncompleteLesson = pathCourse
          .slice(0, courseIndex)
          .find((item) => !completedIds.has(item.id));

        setLockedBy(!token || isAdmin ? null : firstIncompleteLesson || null);
        setLesson(data);
        setSectionIndex(0);
      } catch (error) {
        if (error.name !== "AbortError") setError(error.message);
      } finally {
        setAccessChecked(true);
      }
    }

    loadLesson();
    return () => controller.abort();
  }, [id, token, logout, isAdmin]);

  if (error === "chapter-locked") return <section className="exam-notice"><h1>{t("Chapter locked")}</h1><p>{t("Complete the previous lesson exam in this path to unlock this chapter.")}</p><Link to="/">{t("Back to lessons")}</Link></section>;
  if (error === "trial-locked") {
    return <section className="exam-notice"><h1>{t("Trial chapter locked")}</h1><p>{t("Register to unlock the rest of this learning path.")}</p><Link className="lesson-card__action" to="/register">{t("Register")}</Link> <Link to="/">{t("Back to lessons")}</Link></section>;
  }
  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!lesson) {
    return <p>Loading lesson...</p>;
  }

  if (!accessChecked) {
    return <p>Checking chapter access...</p>;
  }

  if (lockedBy) {
    return (
      <article className="lesson-detail-page">
        <section className="exam-notice exam-notice--locked">
          <p className="quiz-kicker">CHAPTER LOCKED</p>
          <h1>Clear the previous exam first</h1>
          <p>Pass “{lockedBy.title}” to unlock this chapter.</p>
          <Link className="lesson-card__action" to={`/lessons/${lockedBy.id}`}>
            Review previous chapter <span aria-hidden="true">→</span>
          </Link>
        </section>
      </article>
    );
  }

  const lessonSections = lesson.content
    .split("\n## ")
    .map((section, index) => (index === 0 ? section : `## ${section}`))
    .filter((section) => section.trim());
  const isLastSection = sectionIndex === lessonSections.length - 1;
  const comicScenes =
    lesson.lesson_order === 1
      ? isLastSection
        ? lessonComics[7]
        : lessonComics[sectionIndex]
      : lesson.lesson_order === 2
        ? blockchainScenes[sectionIndex]
        : lesson.lesson_order === 3
          ? walletScenes[sectionIndex]
          : lesson.lesson_order === 4
            ? tokenomicsScenes[sectionIndex]
            : branchScenes[lesson.lesson_order] && sectionIndex === 0
              ? branchScenes[lesson.lesson_order]
              : null;
  const showComic = Boolean(comicScenes) && lesson.lesson_order === 1;
  const showMainStory = [2, 15, 16, 17, 18, 19].includes(lesson.lesson_order);
  const showExpandedStory = lesson.path_key === "main" && [30, 31, 32, 33, 34, 35, 36].includes(lesson.lesson_order);
  const hasStoryComic = lesson.path_key !== "main";
  const endingScene = isLastSection && lesson.id === 1 ? lessonComics[7][2] : null;
  const comicScenesToShow = endingScene
    ? comicScenes.slice(0, -1)
    : comicScenes;
  const translateLabel = t;
  const pageKeyTerms = keyTermsByLesson[lesson.lesson_order]?.[sectionIndex] ?? [];

  return (
    <article className="lesson-detail-page">
      <p>
        <Link className="back-to-lessons" to="/">
          Back to lessons
        </Link>
      </p>
      <header className="lesson-intro">
        <p className="lesson-category">{lesson.category}</p>
        <h1>{lesson.title}</h1>
        <p className="lesson-summary">{lesson.summary}</p>
      </header>
      {reviewMode && sectionIndex === 0 && (
        <p className="review-banner" role="status">
          Review the full lesson before trying again. Last score: {reviewScore} / {reviewTotal}.
        </p>
      )}
      <div className="lesson-step-header">
        <p className="lesson-step-count">
          Section {sectionIndex + 1} of {lessonSections.length}
        </p>
      </div>
      <progress
        className="lesson-step-progress"
        value={sectionIndex + 1}
        max={lessonSections.length}
      />
      <div
        className={
          (showComic || hasStoryComic || showMainStory || showExpandedStory)
            ? `lesson-comic-layout${endingScene ? " lesson-comic-layout--ending" : ""}`
            : undefined
        }
      >
        <div className="lesson-content">
          {renderLessonContent(lessonSections[sectionIndex], sectionIndex, lessonSections.length, t("FIELD BRIEFING"))}
          <FieldInsight order={lesson.lesson_order} section={sectionIndex} last={isLastSection} />
          {lesson.lesson_order !== 1 && !showExpandedStory && <ConceptLab key={lesson.id + "-" + sectionIndex} path={lesson.path_key} order={lesson.lesson_order} section={sectionIndex} />}
          {lesson.lesson_order === 2 && <BlockchainDiagram section={sectionIndex} />}
          {lesson.path_key !== "main" && <QuestDiagram path={lesson.path_key} lessonOrder={lesson.lesson_order} section={sectionIndex} />}
          {sectionIndex === 0 && lesson.lesson_order === 1 && <FounderCameo path={lesson.path_key} />}
          <CompanionNotes order={lesson.lesson_order} path={lesson.path_key} section={sectionIndex} />
          {pageKeyTerms.length > 0 && (
            <aside className="lesson-key-terms" aria-label="Key terms for this page">
              <p className="lesson-key-terms__title">{translateLabel("KEY TERMS")}</p>
              <dl>
                {pageKeyTerms.map(({ term, meaning }) => (
                  <div className="lesson-key-terms__item" key={term}>
                    <dt>{translateLabel(term)}</dt>
                    <dd>{translateLabel(meaning)}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
          <div className="lesson-navigation">
            <button
              type="button"
              className="lesson-nav-button lesson-nav-button--back"
              onClick={() => setSectionIndex((current) => current - 1)}
              disabled={sectionIndex === 0}
            >
              <span aria-hidden="true">←</span> Back
            </button>
            <span className="lesson-navigation-hint">One block at a time</span>
            {!isLastSection && (
              <button
                type="button"
                className="lesson-nav-button lesson-nav-button--next"
                onClick={() => setSectionIndex((current) => current + 1)}
              >
                Continue quest <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </div>
        <div className="lesson-scene-sequence">
          {hasStoryComic && !showMainStory && <StoryComic path={lesson.path_key} lessonOrder={lesson.lesson_order} section={sectionIndex} />}
          {showExpandedStory && <ChapterComics order={lesson.lesson_order} section={sectionIndex} />}
          {showMainStory && <MainStoryComic order={lesson.lesson_order} section={sectionIndex} />}
          {(hasStoryComic || showMainStory || showExpandedStory) && !isLastSection && <SceneLoading />}
          {showComic && <FirstChapterComics scenes={comicScenesToShow} section={sectionIndex} />}
        {!showComic && !showExpandedStory && (
          <div className="chapter-pair">
            {!showMainStory && !hasStoryComic && <CompanionComic path={lesson.path_key} order={lesson.lesson_order} section={sectionIndex} variant={0} />}
            <CompanionComic path={lesson.path_key} order={lesson.lesson_order} section={sectionIndex} />
          </div>
        )}
        {showExpandedStory && sectionIndex === 4 && <InkStrip order={lesson.lesson_order} />}        {isLastSection && (
            <section className="exam-launch" aria-label="Start the final exam">
              <div className="exam-launch__copy">
                <p className="quiz-kicker">FINAL GATE · CHAPTER CHECKPOINT</p>
                <h2>One last checkpoint before the next chapter.</h2>
                <p>
                  Answer all 10 questions. Get at least 6 right to pass and unlock the next chapter. Score lower, and Mr. B sends you back to review before your next try.
                </p>
              </div>
              <div className="exam-launch__action">
                <div className="exam-launch__pass-mark" aria-label="Passing requirement">
                  <span>PASS REQUIREMENT</span>
                  <strong>At least 6 correct answers</strong>
                  <span>out of 10 questions</span>
                </div>
                <Link className="exam-launch__button" to={`/lessons/${id}/exam`}>
                  Take the final exam <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>
          )}
          {endingScene && (
            <section className="lesson-ending-card" aria-label="Next lesson preview">
              <img src={endingScene.src} alt={endingScene.alt} />
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
