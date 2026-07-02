import { useEffect, useMemo, useState } from "react";
import Cat, { type CatMood } from "./components/Cat";
import {
  CORRECT_MESSAGES,
  COMBO_MESSAGES,
  WRONG_MESSAGES,
  LEVEL_UP_MESSAGES,
  RESULT_GREAT,
  RESULT_GOOD,
  RESULT_OKAY,
  HOME_GREETINGS,
  pick,
} from "./data/catMessages";
import { TOPICS, QUESTION_MAP, topicOfQuestion, type Question, type Difficulty } from "./data/questions";
import {
  loadProgress,
  saveProgress,
  resetProgress,
  levelFromXp,
  xpIntoLevel,
  todayKey,
  yesterdayKey,
  XP_PER_LEVEL,
  type Progress,
} from "./lib/storage";

// ─────────────────────────────────────────────
// Oyun ayarları — istersen buradan değiştir!
// ─────────────────────────────────────────────
const MAX_HEARTS = 5; // her quiz 5 canla başlar
const DAILY_QUESTION_COUNT = 10; // günlük görevdeki soru sayısı
const DAILY_BONUS_XP = 30; // günlük görevi bitirme ödülü
const XP_BY_DIFFICULTY: Record<Difficulty, number> = { easy: 10, medium: 15, hard: 20 };

const DIFFICULTY_LABEL: Record<Difficulty, { text: string; cls: string }> = {
  easy: { text: "Kolay", cls: "bg-emerald-100 text-emerald-700" },
  medium: { text: "Orta", cls: "bg-amber-100 text-amber-700" },
  hard: { text: "Zor", cls: "bg-rose-100 text-rose-700" },
};

type Screen = "home" | "topics" | "quiz" | "result" | "notebook" | "progress";

type QuizMode =
  | { kind: "topic"; topicId: string }
  | { kind: "daily" }
  | { kind: "notebook" };

interface QuizSession {
  mode: QuizMode;
  questions: Question[];
  index: number;
  hearts: number;
  combo: number;
  correctCount: number;
  wrongCount: number;
  xpEarned: number;
  scoreEarned: number;
  /** Seçilen şık (henüz cevaplanmadıysa null) */
  answered: number | null;
  catMessage: string;
  catMood: CatMood;
  leveledUpTo: number | null;
  heartJustLost: boolean;
  dailyCompleted: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ─────────────────────────────────────────────
// Küçük yardımcı bileşenler
// ─────────────────────────────────────────────

function Hearts({ count, shake }: { count: number; shake: boolean }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} can`}>
      {Array.from({ length: MAX_HEARTS }, (_, i) => (
        <span
          key={i}
          className={`text-lg ${i === count && shake ? "anim-heart-lost" : ""} ${
            i < count ? "" : "opacity-30 grayscale"
          }`}
        >
          💗
        </span>
      ))}
    </div>
  );
}

function XpBar({ xp }: { xp: number }) {
  const into = xpIntoLevel(xp);
  const pct = (into / XP_PER_LEVEL) * 100;
  return (
    <div className="flex items-center gap-2">
      <span className="rounded-full bg-purple-500 px-2 py-0.5 text-xs font-bold text-white shadow-sm">
        Sv {levelFromXp(xp)}
      </span>
      <div className="h-3 w-24 overflow-hidden rounded-full bg-purple-100 sm:w-36">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-purple-500">
        {into}/{XP_PER_LEVEL}
      </span>
    </div>
  );
}

/** Pamuk'un konuşma balonu */
function CatBubble({ mood, message, small }: { mood: CatMood; message: string; small?: boolean }) {
  return (
    <div className="anim-pop flex items-start gap-2">
      <div className="shrink-0">
        <Cat mood={mood} size={small ? 56 : 72} />
      </div>
      <div className="bubble-tail relative mt-2 rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm font-medium text-purple-900 shadow-md">
        {message}
      </div>
    </div>
  );
}

/** Seviye atlayınca / harika sonuçta yağan konfeti */
function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        emoji: ["🎉", "💜", "🌸", "⭐", "🐾", "💖"][i % 6],
        size: 14 + Math.random() * 14,
      })),
    []
  );
  return (
    <>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, fontSize: p.size }}
        >
          {p.emoji}
        </span>
      ))}
    </>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mb-4 flex items-center gap-1 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-purple-600 shadow-sm transition hover:bg-white active:scale-95"
    >
      ← Geri
    </button>
  );
}

// ─────────────────────────────────────────────
// Ana uygulama
// ─────────────────────────────────────────────

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>("home");
  const [session, setSession] = useState<QuizSession | null>(null);
  const [greeting] = useState(() => pick(HOME_GREETINGS));

  // Her değişiklikte ilerlemeyi kaydet
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // ── Quiz başlatma ──
  function startQuiz(mode: QuizMode) {
    let questions: Question[] = [];
    if (mode.kind === "topic") {
      const topic = TOPICS.find((t) => t.id === mode.topicId);
      if (!topic) return;
      questions = shuffle(topic.questions);
    } else if (mode.kind === "daily") {
      // Günlük görev: tüm konulardan karışık sorular
      questions = shuffle(TOPICS.flatMap((t) => t.questions)).slice(0, DAILY_QUESTION_COUNT);
    } else {
      // Yanlış defterindeki sorular
      questions = shuffle(
        progress.wrongBook.map((w) => QUESTION_MAP[w.questionId]).filter(Boolean)
      ).slice(0, 10);
    }
    if (questions.length === 0) return;

    setSession({
      mode,
      questions,
      index: 0,
      hearts: MAX_HEARTS,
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
    setScreen("quiz");
  }

  // ── Cevap seçme ──
  function answer(choiceIndex: number) {
    if (!session || session.answered !== null) return;
    const question = session.questions[session.index];
    const correct = choiceIndex === question.answerIndex;
    const topic = topicOfQuestion(question.id);
    const topicId = topic ? topic.id : "diger";

    if (correct) {
      const newCombo = session.combo + 1;
      const baseXp = XP_BY_DIFFICULTY[question.difficulty];
      const comboBonus = newCombo >= 2 ? Math.min(newCombo, 5) * 2 : 0;
      const xpGain = baseXp + comboBonus;
      const scoreGain = xpGain * 10;

      const oldLevel = levelFromXp(progress.xp);
      const newLevel = levelFromXp(progress.xp + xpGain);

      setProgress((p) => {
        const stat = p.topicStats[topicId] ?? { correct: 0, wrong: 0 };
        return {
          ...p,
          xp: p.xp + xpGain,
          score: p.score + scoreGain,
          totalCorrect: p.totalCorrect + 1,
          bestCombo: Math.max(p.bestCombo, newCombo),
          topicStats: { ...p.topicStats, [topicId]: { ...stat, correct: stat.correct + 1 } },
          // Yanlış defterinden geliyorsa ve doğru bildiyse defterden düşür
          wrongBook:
            session.mode.kind === "notebook"
              ? p.wrongBook.filter((w) => w.questionId !== question.id)
              : p.wrongBook,
        };
      });

      setSession({
        ...session,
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
      setProgress((p) => {
        const stat = p.topicStats[topicId] ?? { correct: 0, wrong: 0 };
        const alreadyInBook = p.wrongBook.some((w) => w.questionId === question.id);
        return {
          ...p,
          totalWrong: p.totalWrong + 1,
          topicStats: { ...p.topicStats, [topicId]: { ...stat, wrong: stat.wrong + 1 } },
          wrongBook: alreadyInBook
            ? p.wrongBook.map((w) =>
                w.questionId === question.id
                  ? { ...w, chosenIndex: choiceIndex, date: todayKey() }
                  : w
              )
            : [...p.wrongBook, { questionId: question.id, chosenIndex: choiceIndex, date: todayKey() }],
        };
      });

      setSession({
        ...session,
        hearts: session.hearts - 1,
        combo: 0,
        wrongCount: session.wrongCount + 1,
        answered: choiceIndex,
        catMessage: pick(WRONG_MESSAGES),
        catMood: "sad",
        leveledUpTo: null,
        heartJustLost: true,
      });
    }
  }

  // ── Sonraki soru / bitiş ──
  function nextQuestion() {
    if (!session) return;
    const isLast = session.index === session.questions.length - 1;
    const outOfHearts = session.hearts === 0;

    if (isLast || outOfHearts) {
      // Günlük görev tamamen bitirildiyse seri (streak) güncelle + bonus ver
      let dailyCompleted = false;
      if (session.mode.kind === "daily" && isLast && !outOfHearts) {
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
      setScreen("result");
    } else {
      setSession({
        ...session,
        index: session.index + 1,
        answered: null,
        catMessage: "",
        catMood: "happy",
        leveledUpTo: null,
        heartJustLost: false,
      });
    }
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-4 pb-8 pt-4 sm:pt-6">
      {screen === "home" && (
        <HomeScreen
          progress={progress}
          greeting={greeting}
          onNavigate={setScreen}
          onStartDaily={() => startQuiz({ kind: "daily" })}
        />
      )}
      {screen === "topics" && (
        <TopicsScreen
          progress={progress}
          onBack={() => setScreen("home")}
          onSelect={(topicId) => startQuiz({ kind: "topic", topicId })}
        />
      )}
      {screen === "quiz" && session && (
        <QuizScreen session={session} progress={progress} onAnswer={answer} onNext={nextQuestion} onQuit={() => setScreen("home")} />
      )}
      {screen === "result" && session && (
        <ResultScreen
          session={session}
          progress={progress}
          onRetry={() => startQuiz(session.mode)}
          onTopics={() => setScreen("topics")}
          onHome={() => setScreen("home")}
        />
      )}
      {screen === "notebook" && (
        <NotebookScreen
          progress={progress}
          onBack={() => setScreen("home")}
          onRemove={(questionId) =>
            setProgress((p) => ({ ...p, wrongBook: p.wrongBook.filter((w) => w.questionId !== questionId) }))
          }
          onPractice={() => startQuiz({ kind: "notebook" })}
        />
      )}
      {screen === "progress" && (
        <ProgressScreen
          progress={progress}
          onBack={() => setScreen("home")}
          onReset={() => setProgress(resetProgress())}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// 1) ANA SAYFA
// ─────────────────────────────────────────────

function HomeScreen({
  progress,
  greeting,
  onNavigate,
  onStartDaily,
}: {
  progress: Progress;
  greeting: string;
  onNavigate: (s: Screen) => void;
  onStartDaily: () => void;
}) {
  const dailyDone = progress.daily.lastCompletedDate === todayKey();

  return (
    <div className="anim-slide-up">
      {/* Başlık */}
      <header className="mb-6 text-center">
        <div className="anim-float inline-block">
          <Cat mood="happy" size={120} />
        </div>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-purple-700">
          KPSS Kedili Macera
        </h1>
        <p className="mt-1 text-sm font-medium text-purple-400">
          Pamuk ile matematik çalışma zamanı 🐾
        </p>
      </header>

      {/* Pamuk'un selamı */}
      <div className="mb-5">
        <CatBubble mood="happy" message={greeting} small />
      </div>

      {/* Durum kartı */}
      <div className="mb-5 rounded-3xl bg-white/80 p-4 shadow-md backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <XpBar xp={progress.xp} />
          <div className="flex items-center gap-3 text-sm font-bold">
            <span className="text-amber-500">⭐ {progress.score.toLocaleString("tr-TR")}</span>
            <span className="text-orange-500">🔥 {progress.daily.streak} gün</span>
          </div>
        </div>
      </div>

      {/* Menü butonları */}
      <div className="grid gap-3">
        <button
          onClick={onStartDaily}
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-400 to-purple-400 p-5 text-left text-white shadow-lg transition hover:shadow-xl active:scale-[0.98]"
        >
          <div className="text-lg font-extrabold">
            ☀️ Günlük Görev {dailyDone && "✅"}
          </div>
          <div className="text-sm text-pink-50">
            {dailyDone
              ? "Bugünkü görev tamam! İstersen yine de çözebilirsin 😸"
              : `${DAILY_QUESTION_COUNT} karışık soru · bitirene +${DAILY_BONUS_XP} XP bonus!`}
          </div>
        </button>

        <button
          onClick={() => onNavigate("topics")}
          className="rounded-3xl bg-white/90 p-5 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-lg font-extrabold text-purple-700">📚 Konu Çalış</div>
          <div className="text-sm text-purple-400">10 KPSS konusu seni bekliyor</div>
        </button>

        <button
          onClick={() => onNavigate("notebook")}
          className="rounded-3xl bg-white/90 p-5 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-lg font-extrabold text-purple-700">
            📖 Yanlış Defterim
            {progress.wrongBook.length > 0 && (
              <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-500">
                {progress.wrongBook.length}
              </span>
            )}
          </div>
          <div className="text-sm text-purple-400">
            {progress.wrongBook.length === 0
              ? "Defter bomboş, harikasın!"
              : "Yanlışlarını Pamuk'la tekrar et"}
          </div>
        </button>

        <button
          onClick={() => onNavigate("progress")}
          className="rounded-3xl bg-white/90 p-5 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-lg font-extrabold text-purple-700">📈 İlerlemem</div>
          <div className="text-sm text-purple-400">İstatistikler ve başarılar</div>
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-purple-300">
        Sevgiyle hazırlandı 💜 Pamuk hep yanında!
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// 2) KONU SEÇİMİ
// ─────────────────────────────────────────────

function TopicsScreen({
  progress,
  onBack,
  onSelect,
}: {
  progress: Progress;
  onBack: () => void;
  onSelect: (topicId: string) => void;
}) {
  return (
    <div className="anim-slide-up">
      <BackButton onClick={onBack} />
      <div className="mb-4 flex items-center gap-3">
        <Cat mood="thinking" size={56} />
        <div>
          <h2 className="text-2xl font-extrabold text-purple-700">Konu Seç</h2>
          <p className="text-sm text-purple-400">Hangi konuyu çalışalım miyav?</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TOPICS.map((topic) => {
          const stat = progress.topicStats[topic.id];
          const total = stat ? stat.correct + stat.wrong : 0;
          const pct = total > 0 ? Math.round((stat!.correct / total) * 100) : null;
          return (
            <button
              key={topic.id}
              onClick={() => onSelect(topic.id)}
              className={`rounded-3xl bg-gradient-to-br ${topic.color} p-4 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]`}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{topic.emoji}</span>
                {pct !== null && (
                  <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-bold text-purple-600">
                    %{pct} başarı
                  </span>
                )}
              </div>
              <div className="mt-2 font-extrabold text-purple-800">{topic.name}</div>
              <div className="text-xs font-medium text-purple-500">
                {topic.questions.length} soru
                {total > 0 && ` · ${total} deneme`}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 3) QUIZ EKRANI
// ─────────────────────────────────────────────

function QuizScreen({
  session,
  progress,
  onAnswer,
  onNext,
  onQuit,
}: {
  session: QuizSession;
  progress: Progress;
  onAnswer: (i: number) => void;
  onNext: () => void;
  onQuit: () => void;
}) {
  const question = session.questions[session.index];
  const answered = session.answered !== null;
  const wasCorrect = answered && session.answered === question.answerIndex;
  const diff = DIFFICULTY_LABEL[question.difficulty];

  const modeTitle =
    session.mode.kind === "daily"
      ? "☀️ Günlük Görev"
      : session.mode.kind === "notebook"
        ? "📖 Defter Tekrarı"
        : `${TOPICS.find((t) => session.mode.kind === "topic" && t.id === session.mode.topicId)?.emoji ?? "📚"} ${
            TOPICS.find((t) => session.mode.kind === "topic" && t.id === session.mode.topicId)?.name ?? "Konu"
          }`;

  return (
    <div className="anim-slide-up">
      {session.leveledUpTo !== null && <Confetti />}

      {/* Üst bilgi çubuğu */}
      <div className="mb-3 flex items-center justify-between rounded-2xl bg-white/80 px-3 py-2 shadow-sm backdrop-blur">
        <button
          onClick={onQuit}
          className="rounded-full px-2 py-1 text-sm font-bold text-purple-400 transition hover:bg-purple-50"
          title="Quizden çık"
        >
          ✕
        </button>
        <Hearts count={session.hearts} shake={session.heartJustLost} />
        <XpBar xp={progress.xp} />
      </div>

      {/* İlerleme çubuğu */}
      <div className="mb-1 flex items-center justify-between text-xs font-bold text-purple-500">
        <span>{modeTitle}</span>
        <span>
          {session.index + 1} / {session.questions.length}
          {session.combo >= 2 && <span className="ml-2 text-orange-500">🔥 x{session.combo}</span>}
        </span>
      </div>
      <div className="mb-4 h-2.5 overflow-hidden rounded-full bg-white/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-300"
          style={{ width: `${((session.index + (answered ? 1 : 0)) / session.questions.length) * 100}%` }}
        />
      </div>

      {/* Soru kartı */}
      <div className={`rounded-3xl bg-white p-5 shadow-lg ${answered && !wasCorrect ? "anim-shake" : ""}`}>
        <div className="mb-3 flex items-center justify-between">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${diff.cls}`}>{diff.text}</span>
          <span className="text-xs font-semibold text-purple-300">
            +{XP_BY_DIFFICULTY[question.difficulty]} XP
          </span>
        </div>
        <p className="text-base font-semibold leading-relaxed text-purple-900">{question.text}</p>

        {/* Şıklar */}
        <div className="mt-4 grid gap-2.5">
          {question.choices.map((choice, i) => {
            const letters = ["A", "B", "C", "D"];
            let cls =
              "border-purple-100 bg-purple-50/50 text-purple-800 hover:border-purple-300 hover:bg-purple-50";
            if (answered) {
              if (i === question.answerIndex) {
                cls = "border-emerald-400 bg-emerald-50 text-emerald-800";
              } else if (i === session.answered) {
                cls = "border-rose-400 bg-rose-50 text-rose-700";
              } else {
                cls = "border-purple-100 bg-white text-purple-300";
              }
            }
            return (
              <button
                key={i}
                disabled={answered}
                onClick={() => onAnswer(i)}
                className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition active:scale-[0.98] ${cls}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold shadow-sm">
                  {answered && i === question.answerIndex
                    ? "✓"
                    : answered && i === session.answered
                      ? "✗"
                      : letters[i]}
                </span>
                {choice}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cevap sonrası: Pamuk + açıklama + devam */}
      {answered && (
        <div className="mt-4">
          <CatBubble
            mood={session.catMood}
            message={
              session.leveledUpTo !== null
                ? `${session.catMessage} Artık Seviye ${session.leveledUpTo}'sın!`
                : session.catMessage
            }
            small
          />

          <div className="anim-slide-up mt-3 rounded-2xl border-2 border-purple-100 bg-white/90 p-4">
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-purple-400">
              🎓 Pamuk anlatıyor
            </div>
            <p className="text-sm leading-relaxed text-purple-800">{question.explanation}</p>
          </div>

          <button
            onClick={onNext}
            className="mt-4 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:shadow-xl active:scale-[0.98]"
          >
            {session.index === session.questions.length - 1 || session.hearts === 0
              ? "Sonucu Gör 🏁"
              : "Devam Et →"}
          </button>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// 4) SONUÇ EKRANI
// ─────────────────────────────────────────────

function ResultScreen({
  session,
  progress,
  onRetry,
  onTopics,
  onHome,
}: {
  session: QuizSession;
  progress: Progress;
  onRetry: () => void;
  onTopics: () => void;
  onHome: () => void;
}) {
  const answeredCount = session.correctCount + session.wrongCount;
  const accuracy = answeredCount > 0 ? session.correctCount / answeredCount : 0;
  const tier = accuracy >= 0.8 ? "great" : accuracy >= 0.5 ? "good" : "okay";

  const [message] = useState(() =>
    tier === "great" ? pick(RESULT_GREAT) : tier === "good" ? pick(RESULT_GOOD) : pick(RESULT_OKAY)
  );
  const mood: CatMood = tier === "great" ? "love" : tier === "good" ? "excited" : "happy";
  const stars = tier === "great" ? 3 : tier === "good" ? 2 : 1;

  return (
    <div className="anim-slide-up flex flex-col items-center pt-6 text-center">
      {tier === "great" && <Confetti />}

      <div className="anim-float">
        <Cat mood={mood} size={130} />
      </div>

      {/* Yıldızlar */}
      <div className="mt-2 flex gap-1 text-3xl">
        {[1, 2, 3].map((s) => (
          <span key={s} className={`anim-pop ${s <= stars ? "" : "opacity-25 grayscale"}`} style={{ animationDelay: `${s * 0.15}s` }}>
            ⭐
          </span>
        ))}
      </div>

      <h2 className="mt-2 text-2xl font-extrabold text-purple-700">
        {session.hearts === 0 ? "Canlar Bitti!" : "Bölüm Tamamlandı!"}
      </h2>
      <p className="mx-auto mt-2 max-w-xs text-sm font-medium text-purple-500">{message}</p>

      {/* İstatistik kartları */}
      <div className="mt-5 grid w-full grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-emerald-500">{session.correctCount}</div>
          <div className="text-xs font-bold text-purple-400">Doğru ✓</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-rose-400">{session.wrongCount}</div>
          <div className="text-xs font-bold text-purple-400">Yanlış ✗</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-purple-500">+{session.xpEarned}</div>
          <div className="text-xs font-bold text-purple-400">XP Kazandın</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-amber-500">
            +{session.scoreEarned.toLocaleString("tr-TR")}
          </div>
          <div className="text-xs font-bold text-purple-400">Puan</div>
        </div>
      </div>

      {session.dailyCompleted && (
        <div className="anim-pop mt-4 w-full rounded-2xl bg-gradient-to-r from-amber-100 to-orange-100 p-4 text-sm font-bold text-orange-600 shadow-md">
          ☀️ Günlük görev tamam! +{DAILY_BONUS_XP} bonus XP · Seri: 🔥 {progress.daily.streak} gün
        </div>
      )}

      {/* Butonlar */}
      <div className="mt-6 grid w-full gap-3">
        <button
          onClick={onRetry}
          className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 font-extrabold text-white shadow-lg transition hover:shadow-xl active:scale-[0.98]"
        >
          Tekrar Oyna 🔄
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onTopics}
            className="rounded-2xl bg-white/90 py-3 font-bold text-purple-600 shadow-md transition hover:shadow-lg active:scale-[0.98]"
          >
            Konular 📚
          </button>
          <button
            onClick={onHome}
            className="rounded-2xl bg-white/90 py-3 font-bold text-purple-600 shadow-md transition hover:shadow-lg active:scale-[0.98]"
          >
            Ana Sayfa 🏠
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 5) YANLIŞ DEFTERİ
// ─────────────────────────────────────────────

function NotebookScreen({
  progress,
  onBack,
  onRemove,
  onPractice,
}: {
  progress: Progress;
  onBack: () => void;
  onRemove: (questionId: string) => void;
  onPractice: () => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="anim-slide-up">
      <BackButton onClick={onBack} />
      <div className="mb-4 flex items-center gap-3">
        <Cat mood={progress.wrongBook.length === 0 ? "love" : "thinking"} size={56} />
        <div>
          <h2 className="text-2xl font-extrabold text-purple-700">Yanlış Defterim</h2>
          <p className="text-sm text-purple-400">
            {progress.wrongBook.length === 0
              ? "Defter tertemiz, miyav! 🌸"
              : "Bunları birlikte halledeceğiz 🐾"}
          </p>
        </div>
      </div>

      {progress.wrongBook.length === 0 ? (
        <div className="rounded-3xl bg-white/80 p-8 text-center shadow-md">
          <div className="text-5xl">🎀</div>
          <p className="mt-3 font-bold text-purple-600">Hiç yanlışın yok!</p>
          <p className="mt-1 text-sm text-purple-400">
            Soru çözerken yaptığın yanlışlar buraya kaydedilir, sonra birlikte tekrar ederiz.
          </p>
        </div>
      ) : (
        <>
          <button
            onClick={onPractice}
            className="mb-4 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 font-extrabold text-white shadow-lg transition hover:shadow-xl active:scale-[0.98]"
          >
            Defterdekileri Tekrar Çöz 💪
          </button>
          <p className="mb-3 text-center text-xs text-purple-400">
            Tekrarda doğru bildiklerin defterden otomatik silinir!
          </p>

          <div className="grid gap-3">
            {progress.wrongBook.map((entry) => {
              const q = QUESTION_MAP[entry.questionId];
              if (!q) return null;
              const topic = topicOfQuestion(q.id);
              const open = openId === q.id;
              return (
                <div key={q.id} className="overflow-hidden rounded-2xl bg-white/90 shadow-md">
                  <button
                    onClick={() => setOpenId(open ? null : q.id)}
                    className="w-full p-4 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-purple-400">
                        {topic?.emoji} {topic?.name} · {entry.date}
                      </span>
                      <span className="text-purple-300">{open ? "▲" : "▼"}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-purple-800">{q.text}</p>
                  </button>
                  {open && (
                    <div className="anim-slide-up border-t border-purple-50 px-4 pb-4 pt-3">
                      <p className="text-xs font-semibold text-rose-500">
                        Senin cevabın: {q.choices[entry.chosenIndex]}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-emerald-600">
                        Doğru cevap: {q.choices[q.answerIndex]}
                      </p>
                      <div className="mt-3 rounded-xl bg-purple-50 p-3">
                        <div className="mb-1 text-[10px] font-extrabold uppercase tracking-wide text-purple-400">
                          🎓 Pamuk anlatıyor
                        </div>
                        <p className="text-xs leading-relaxed text-purple-800">{q.explanation}</p>
                      </div>
                      <button
                        onClick={() => onRemove(q.id)}
                        className="mt-3 rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-600 transition hover:bg-emerald-200 active:scale-95"
                      >
                        Öğrendim, defterden sil ✓
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// 6) İLERLEME / İSTATİSTİK
// ─────────────────────────────────────────────

function ProgressScreen({
  progress,
  onBack,
  onReset,
}: {
  progress: Progress;
  onBack: () => void;
  onReset: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const totalAnswered = progress.totalCorrect + progress.totalWrong;
  const accuracy = totalAnswered > 0 ? Math.round((progress.totalCorrect / totalAnswered) * 100) : 0;
  const level = levelFromXp(progress.xp);

  return (
    <div className="anim-slide-up">
      <BackButton onClick={onBack} />
      <div className="mb-4 flex items-center gap-3">
        <Cat mood="cool" size={56} />
        <div>
          <h2 className="text-2xl font-extrabold text-purple-700">İlerlemem</h2>
          <p className="text-sm text-purple-400">Ne kadar yol katettik, bakalım miyav!</p>
        </div>
      </div>

      {/* Seviye kartı */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 to-purple-400 p-5 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-pink-100">Seviye</div>
            <div className="text-4xl font-extrabold">{level}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-pink-100">Toplam XP</div>
            <div className="text-2xl font-extrabold">{progress.xp}</div>
          </div>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/30">
          <div
            className="h-full rounded-full bg-white transition-all duration-500"
            style={{ width: `${(xpIntoLevel(progress.xp) / XP_PER_LEVEL) * 100}%` }}
          />
        </div>
        <div className="mt-1 text-right text-xs font-semibold text-pink-100">
          Sonraki seviyeye {XP_PER_LEVEL - xpIntoLevel(progress.xp)} XP kaldı
        </div>
      </div>

      {/* Genel istatistikler */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-amber-500">
            {progress.score.toLocaleString("tr-TR")}
          </div>
          <div className="text-xs font-bold text-purple-400">Toplam Puan ⭐</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-purple-500">%{accuracy}</div>
          <div className="text-xs font-bold text-purple-400">Doğruluk 🎯</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-orange-500">x{progress.bestCombo}</div>
          <div className="text-xs font-bold text-purple-400">En İyi Kombo 🔥</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-pink-500">{progress.daily.streak}</div>
          <div className="text-xs font-bold text-purple-400">Günlük Seri ☀️</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-emerald-500">{progress.totalCorrect}</div>
          <div className="text-xs font-bold text-purple-400">Toplam Doğru ✓</div>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 shadow-md">
          <div className="text-2xl font-extrabold text-rose-400">{progress.totalWrong}</div>
          <div className="text-xs font-bold text-purple-400">Toplam Yanlış ✗</div>
        </div>
      </div>

      {/* Konu bazlı ilerleme */}
      <h3 className="mb-2 mt-6 text-sm font-extrabold uppercase tracking-wide text-purple-400">
        Konu Başarıları 📚
      </h3>
      <div className="grid gap-2">
        {TOPICS.map((topic) => {
          const stat = progress.topicStats[topic.id];
          const total = stat ? stat.correct + stat.wrong : 0;
          const pct = total > 0 ? Math.round((stat!.correct / total) * 100) : 0;
          return (
            <div key={topic.id} className="rounded-2xl bg-white/90 p-3 shadow-sm">
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-purple-700">
                  {topic.emoji} {topic.name}
                </span>
                <span className="text-xs font-semibold text-purple-400">
                  {total === 0 ? "Henüz çözülmedi" : `%${pct} · ${total} soru`}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-purple-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Sıfırlama */}
      <div className="mt-8 rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/50 p-4">
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="w-full text-sm font-bold text-rose-400 transition hover:text-rose-500"
          >
            🗑️ İlerlemeyi Sıfırla
          </button>
        ) : (
          <div className="text-center">
            <p className="text-sm font-bold text-rose-500">
              Emin misin? Tüm XP, puan ve defter silinecek! 🙀
            </p>
            <div className="mt-3 flex justify-center gap-3">
              <button
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="rounded-full bg-rose-400 px-5 py-2 text-sm font-bold text-white transition hover:bg-rose-500 active:scale-95"
              >
                Evet, sıfırla
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="rounded-full bg-white px-5 py-2 text-sm font-bold text-purple-500 shadow-sm transition active:scale-95"
              >
                Vazgeç
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
