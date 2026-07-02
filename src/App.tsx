import { useEffect, useState } from "react";
import {
  CORRECT_MESSAGES,
  COMBO_MESSAGES,
  WRONG_MESSAGES,
  LEVEL_UP_MESSAGES,
  REFILL_MESSAGES,
  HOME_GREETINGS,
  pick,
} from "./data/catMessages";
import { QUESTION_MAP, TOPIC_PATH, topicById, topicOfQuestion, type Question } from "./data";
import { createAdaptive, pickNext, recordAnswer } from "./lib/adaptive";
import {
  dueReviews,
  isTopicUnlocked,
  topicProgressOf,
  type QuizMode,
  type QuizSession,
} from "./lib/game";
import {
  daysFromNowKey,
  levelFromXp,
  loadProgress,
  resetProgress,
  saveProgress,
  todayKey,
  yesterdayKey,
  type Confidence,
  type Progress,
} from "./lib/storage";
import { MAX_HEARTS } from "./components/ui";
import Onboarding from "./screens/Onboarding";
import Home from "./screens/Home";
import Path from "./screens/Path";
import { LessonScreen, LessonReward } from "./screens/Lesson";
import { QuizScreen, ResultScreen } from "./screens/Quiz";
import Review from "./screens/Review";
import Practice from "./screens/Practice";
import ProgressView from "./screens/Progress";
import type { Difficulty } from "./data";

// ─────────────────────────────────────────────
// Oyun ayarları — istersen buradan değiştir!
// ─────────────────────────────────────────────
const QUIZ_LENGTH = 10; // konu/günlük quizlerdeki soru sayısı
const DAILY_BONUS_XP = 30; // günlük görevi bitirme ödülü
const LESSON_XP = 15; // ders bitirme ödülü
const REVIEW_MAX = 10; // bir tekrar oturumundaki en fazla soru
/** Bu aralığa ulaşıp doğru bilinen soru "öğrenildi" sayılır ve kutudan çıkar */
const LEARNED_INTERVAL = 4;
const XP_BY_DIFFICULTY: Record<Difficulty, number> = { easy: 10, medium: 15, hard: 20 };

type Screen =
  | { name: "home" }
  | { name: "path" }
  | { name: "lesson"; topicId: string }
  | { name: "reward"; topicId: string }
  | { name: "quiz" }
  | { name: "result" }
  | { name: "practice" }
  | { name: "review" }
  | { name: "progress" };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const [session, setSession] = useState<QuizSession | null>(null);
  const [greeting] = useState(() => pick(HOME_GREETINGS));

  // Her değişiklikte ilerlemeyi kaydet
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // ── Tanışma ──
  function finishOnboarding(name: string, confidence: Confidence) {
    setProgress((p) => ({ ...p, onboarded: true, name, confidence }));
    setScreen({ name: "home" });
  }

  // ── Ders akışı ──
  function lessonReady(topicId: string) {
    const tp = topicProgressOf(progress, topicId);
    if (!tp.lessonDone) {
      // İlk kez bitirildi: XP ödülü + kutlama ekranı
      setProgress((p) => ({
        ...p,
        xp: p.xp + LESSON_XP,
        score: p.score + LESSON_XP * 10,
        topics: {
          ...p.topics,
          [topicId]: { ...topicProgressOf(p, topicId), lessonDone: true },
        },
      }));
      setScreen({ name: "reward", topicId });
    } else {
      startQuiz({ kind: "topic", topicId });
    }
  }

  // ── Quiz başlatma ──
  function startQuiz(mode: QuizMode) {
    let adaptive = null;
    let queue: Question[] | null = null;
    let first: Question | null = null;
    let total = 0;

    if (mode.kind === "review") {
      const due = dueReviews(progress);
      queue = shuffle(due.map((r) => QUESTION_MAP[r.questionId]).filter(Boolean)).slice(0, REVIEW_MAX);
      if (queue.length === 0) return;
      first = queue[0];
      total = queue.length;
    } else {
      const pool =
        mode.kind === "topic"
          ? (topicById(mode.topicId)?.questions ?? [])
          : TOPIC_PATH.filter((t) => isTopicUnlocked(progress, t.id)).flatMap((t) => t.questions);
      if (pool.length === 0) return;
      adaptive = createAdaptive(pool, QUIZ_LENGTH);
      first = pickNext(adaptive);
      if (!first) return;
      total = adaptive.total;
    }

    setSession({
      mode,
      adaptive,
      queue,
      current: first,
      index: 0,
      total,
      hearts: MAX_HEARTS,
      refills: 0,
      combo: 0,
      correctCount: 0,
      wrongCount: 0,
      xpEarned: 0,
      scoreEarned: 0,
      answered: null,
      catMessage: "",
      catMood: "happy",
      leveledUpTo: null,
      heartJustLost: false,
      dailyCompleted: false,
    });
    setScreen({ name: "quiz" });
  }

  // ── Cevap ──
  function answer(choiceIndex: number) {
    if (!session || session.answered !== null) return;
    const question = session.current;
    const correct = choiceIndex === question.answerIndex;
    const topicId = topicOfQuestion(question.id)?.id ?? "diger";
    const adaptive = session.adaptive
      ? recordAnswer(session.adaptive, question.id, correct)
      : null;

    if (correct) {
      const newCombo = session.combo + 1;
      const baseXp = XP_BY_DIFFICULTY[question.difficulty];
      const comboBonus = newCombo >= 2 ? Math.min(newCombo, 5) * 2 : 0;
      const xpGain = baseXp + comboBonus;
      const scoreGain = xpGain * 10;

      const oldLevel = levelFromXp(progress.xp);
      const newLevel = levelFromXp(progress.xp + xpGain);

      setProgress((p) => {
        const tp = topicProgressOf(p, topicId);
        // Tekrar modunda doğru bilinen soru: aralığı 2 katına çıkar ya da mezun et
        let review = p.review;
        if (session.mode.kind === "review") {
          const entry = p.review.find((r) => r.questionId === question.id);
          if (entry) {
            review =
              entry.intervalDays >= LEARNED_INTERVAL
                ? p.review.filter((r) => r.questionId !== question.id)
                : p.review.map((r) =>
                    r.questionId === question.id
                      ? {
                          ...r,
                          intervalDays: r.intervalDays * 2,
                          due: daysFromNowKey(r.intervalDays * 2),
                        }
                      : r
                  );
          }
        }
        return {
          ...p,
          xp: p.xp + xpGain,
          score: p.score + scoreGain,
          totalCorrect: p.totalCorrect + 1,
          bestCombo: Math.max(p.bestCombo, newCombo),
          topics: { ...p.topics, [topicId]: { ...tp, correct: tp.correct + 1 } },
          review,
        };
      });

      setSession({
        ...session,
        adaptive,
        combo: newCombo,
        correctCount: session.correctCount + 1,
        xpEarned: session.xpEarned + xpGain,
        scoreEarned: session.scoreEarned + scoreGain,
        answered: choiceIndex,
        catMessage:
          newLevel > oldLevel
            ? pick(LEVEL_UP_MESSAGES)
            : newCombo >= 3
              ? pick(COMBO_MESSAGES)
              : pick(CORRECT_MESSAGES),
        catMood: newLevel > oldLevel ? "cool" : newCombo >= 3 ? "excited" : "love",
        leveledUpTo: newLevel > oldLevel ? newLevel : null,
        heartJustLost: false,
      });
    } else {
      // Yanlış: can azalır ama canlar biterse Pamuk yeniler — öğrenme cezasız!
      const heartsLeft = session.hearts - 1;
      const refilled = heartsLeft <= 0;

      setProgress((p) => {
        const tp = topicProgressOf(p, topicId);
        const existing = p.review.find((r) => r.questionId === question.id);
        const review = existing
          ? p.review.map((r) =>
              r.questionId === question.id
                ? { ...r, chosenIndex: choiceIndex, intervalDays: 1, due: daysFromNowKey(1) }
                : r
            )
          : [
              ...p.review,
              {
                questionId: question.id,
                chosenIndex: choiceIndex,
                addedDate: todayKey(),
                due: daysFromNowKey(1),
                intervalDays: 1,
              },
            ];
        return {
          ...p,
          totalWrong: p.totalWrong + 1,
          topics: { ...p.topics, [topicId]: { ...tp, wrong: tp.wrong + 1 } },
          review,
        };
      });

      setSession({
        ...session,
        adaptive,
        hearts: refilled ? MAX_HEARTS : heartsLeft,
        refills: refilled ? session.refills + 1 : session.refills,
        combo: 0,
        wrongCount: session.wrongCount + 1,
        answered: choiceIndex,
        catMessage: refilled ? pick(REFILL_MESSAGES) : pick(WRONG_MESSAGES),
        catMood: refilled ? "love" : "sad",
        leveledUpTo: null,
        heartJustLost: !refilled,
      });
    }
  }

  // ── Sıradaki soru / bitiş ──
  function nextQuestion() {
    if (!session) return;
    const answeredCount = session.index + 1;
    let nextQ: Question | null = null;
    if (answeredCount < session.total) {
      nextQ = session.queue ? (session.queue[answeredCount] ?? null) : pickNext(session.adaptive!);
    }

    if (!nextQ) {
      finishQuiz(answeredCount);
    } else {
      setSession({
        ...session,
        current: nextQ,
        index: answeredCount,
        answered: null,
        catMessage: "",
        catMood: "happy",
        leveledUpTo: null,
        heartJustLost: false,
      });
    }
  }

  function finishQuiz(answeredCount: number) {
    if (!session) return;
    const accuracy = answeredCount > 0 ? session.correctCount / answeredCount : 0;
    let dailyCompleted = false;

    if (session.mode.kind === "topic") {
      const topicId = session.mode.topicId;
      setProgress((p) => {
        const tp = topicProgressOf(p, topicId);
        return {
          ...p,
          topics: {
            ...p.topics,
            [topicId]: {
              ...tp,
              quizzesDone: tp.quizzesDone + 1,
              bestAccuracy: Math.max(tp.bestAccuracy, accuracy),
            },
          },
        };
      });
    }

    if (session.mode.kind === "daily" && answeredCount >= session.total) {
      const today = todayKey();
      if (progress.daily.lastCompletedDate !== today) {
        dailyCompleted = true;
        setProgress((p) => ({
          ...p,
          xp: p.xp + DAILY_BONUS_XP,
          score: p.score + DAILY_BONUS_XP * 10,
          daily: {
            lastCompletedDate: today,
            streak: p.daily.lastCompletedDate === yesterdayKey() ? p.daily.streak + 1 : 1,
          },
        }));
      }
    }

    setSession({ ...session, answered: null, dailyCompleted });
    setScreen({ name: "result" });
  }

  function retryQuiz() {
    if (!session) return;
    if (session.mode.kind === "review" && dueReviews(progress).length === 0) {
      setScreen({ name: "review" });
      return;
    }
    startQuiz(session.mode);
  }

  // ── Tanışma tamamlanmadıysa önce o ──
  if (!progress.onboarded) {
    return (
      <Shell>
        <Onboarding onFinish={finishOnboarding} />
      </Shell>
    );
  }

  return (
    <Shell>
      {screen.name === "home" && (
        <Home
          progress={progress}
          greeting={greeting}
          onLearn={() => setScreen({ name: "path" })}
          onPractice={() => setScreen({ name: "practice" })}
          onReview={() => setScreen({ name: "review" })}
          onProgress={() => setScreen({ name: "progress" })}
          onDaily={() => startQuiz({ kind: "daily" })}
        />
      )}
      {screen.name === "path" && (
        <Path
          progress={progress}
          onBack={() => setScreen({ name: "home" })}
          onLesson={(topicId) => setScreen({ name: "lesson", topicId })}
          onQuiz={(topicId) => startQuiz({ kind: "topic", topicId })}
        />
      )}
      {screen.name === "lesson" && (
        <LessonScreen
          topicId={screen.topicId}
          onBack={() => setScreen({ name: "path" })}
          onReady={() => lessonReady(screen.topicId)}
        />
      )}
      {screen.name === "reward" && (
        <LessonReward
          topicId={screen.topicId}
          progress={progress}
          xpGained={LESSON_XP}
          onQuiz={() => startQuiz({ kind: "topic", topicId: screen.topicId })}
          onPath={() => setScreen({ name: "path" })}
        />
      )}
      {screen.name === "quiz" && session && (
        <QuizScreen
          session={session}
          progress={progress}
          onAnswer={answer}
          onNext={nextQuestion}
          onQuit={() => setScreen({ name: "home" })}
        />
      )}
      {screen.name === "result" && session && (
        <ResultScreen
          session={session}
          progress={progress}
          dailyBonusXp={DAILY_BONUS_XP}
          onRetry={retryQuiz}
          onPath={() => setScreen({ name: "path" })}
          onHome={() => setScreen({ name: "home" })}
        />
      )}
      {screen.name === "practice" && (
        <Practice
          progress={progress}
          onBack={() => setScreen({ name: "home" })}
          onSelect={(topicId) => {
            // Ders okunmadıysa alıştırmadan önce derse yönlendir
            const tp = topicProgressOf(progress, topicId);
            if (!tp.lessonDone) setScreen({ name: "lesson", topicId });
            else startQuiz({ kind: "topic", topicId });
          }}
        />
      )}
      {screen.name === "review" && (
        <Review
          progress={progress}
          onBack={() => setScreen({ name: "home" })}
          onStartReview={() => startQuiz({ kind: "review" })}
          onPracticeTopic={(topicId) => startQuiz({ kind: "topic", topicId })}
          onRemove={(questionId) =>
            setProgress((p) => ({
              ...p,
              review: p.review.filter((r) => r.questionId !== questionId),
            }))
          }
        />
      )}
      {screen.name === "progress" && (
        <ProgressView
          progress={progress}
          onBack={() => setScreen({ name: "home" })}
          onReset={() => {
            setProgress(resetProgress());
            setSession(null);
          }}
        />
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-4 pb-8 pt-4 sm:pt-6">
      {children}
    </div>
  );
}
