/**
 * ✏️ QUIZ EKRANI + SONUÇ EKRANI
 * Uyarlanabilir sorular, Pamuk'un tepkileri, öğretmen gibi açıklamalar.
 */

import { useState } from "react";
import Cat, { type CatMood } from "../components/Cat";
import { CatBubble, Confetti, Hearts, PrimaryButton, SoftButton, XpBar } from "../components/ui";
import { pick, EFFORT_MESSAGES, RESULT_GREAT, RESULT_GOOD, RESULT_OKAY } from "../data/catMessages";
import { pickLoveNote, SIGNATURE } from "../data/loveNotes";
import { modeTitle, type QuizSession } from "../lib/game";
import type { Progress } from "../lib/storage";
import type { Difficulty } from "../data";

const XP_BY_DIFFICULTY: Record<Difficulty, number> = { easy: 10, medium: 15, hard: 20 };

const DIFFICULTY_LABEL: Record<Difficulty, { text: string; cls: string }> = {
  easy: { text: "Kolay", cls: "bg-emerald-100 text-emerald-700" },
  medium: { text: "Orta", cls: "bg-amber-100 text-amber-700" },
  hard: { text: "Zor", cls: "bg-rose-100 text-rose-700" },
};

export function QuizScreen({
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
  const question = session.current;
  const answered = session.answered !== null;
  const wasCorrect = answered && session.answered === question.answerIndex;
  const diff = DIFFICULTY_LABEL[question.difficulty];
  const letters = ["A", "B", "C", "D"];

  return (
    <div className="anim-slide-up pb-4">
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
        <span>{modeTitle(session.mode)}</span>
        <span>
          {session.index + 1} / {session.total}
          {session.combo >= 2 && <span className="ml-2 text-orange-500">🔥 x{session.combo}</span>}
        </span>
      </div>
      <div className="mb-4 h-2.5 overflow-hidden rounded-full bg-white/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-300"
          style={{ width: `${((session.index + (answered ? 1 : 0)) / session.total) * 100}%` }}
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

      {/* Cevap sonrası: Pamuk + öğretmen açıklaması + devam */}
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

          {/* Yanlışsa: neden yanlış + doğru mantık + benzer örnek */}
          {!wasCorrect && session.answered !== null && (
            <div className="anim-slide-up mt-3 rounded-2xl border-2 border-rose-100 bg-white/95 p-4">
              <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-rose-400">
                🔍 Neden olmadı?
              </div>
              <p className="text-sm leading-relaxed text-purple-800">
                Senin cevabın: <b className="text-rose-500">{question.choices[session.answered]}</b>.{" "}
                {question.trap ??
                  `Doğrusu ${question.choices[question.answerIndex]} olacaktı — gel mantığını birlikte kuralım:`}
              </p>
            </div>
          )}

          <div className="anim-slide-up mt-3 rounded-2xl border-2 border-purple-100 bg-white/95 p-4">
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-purple-400">
              🎓 Pamuk anlatıyor
            </div>
            <p className="text-sm leading-relaxed text-purple-800">{question.explanation}</p>
            {!wasCorrect && question.similar && (
              <p className="mt-2 rounded-xl bg-purple-50 p-3 text-sm leading-relaxed text-purple-700">
                🐾 {question.similar}
              </p>
            )}
          </div>

          <PrimaryButton onClick={onNext} className="mt-4">
            {session.index + 1 >= session.total ? "Sonucu Gör 🏁" : "Devam Et →"}
          </PrimaryButton>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// 🏁 SONUÇ EKRANI
// ─────────────────────────────────────────────

export function ResultScreen({
  session,
  progress,
  dailyBonusXp,
  onRetry,
  onPath,
  onHome,
}: {
  session: QuizSession;
  progress: Progress;
  dailyBonusXp: number;
  onRetry: () => void;
  onPath: () => void;
  onHome: () => void;
}) {
  const answeredCount = session.correctCount + session.wrongCount;
  const accuracy = answeredCount > 0 ? session.correctCount / answeredCount : 0;
  const tier = accuracy >= 0.8 ? "great" : accuracy >= 0.5 ? "good" : "okay";

  const [message] = useState(() =>
    tier === "great" ? pick(RESULT_GREAT) : tier === "good" ? pick(RESULT_GOOD) : pick(RESULT_OKAY)
  );
  const [effort] = useState(() => pick(EFFORT_MESSAGES));
  const [loveNote] = useState(() => (Math.random() < 0.35 ? pickLoveNote() : null));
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
          <span
            key={s}
            className={`anim-pop ${s <= stars ? "" : "opacity-25 grayscale"}`}
            style={{ animationDelay: `${s * 0.15}s` }}
          >
            ⭐
          </span>
        ))}
      </div>

      <h2 className="mt-2 text-2xl font-extrabold text-purple-700">Bölüm Tamamlandı!</h2>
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

      {/* Pamuk'un çaba mesajı — skor ne olursa olsun */}
      <div className="mt-4 w-full rounded-2xl bg-white/80 p-4 text-sm font-medium text-purple-600 shadow-sm">
        🐾 {effort}
        {session.refills > 0 && (
          <span className="mt-1 block text-xs text-purple-400">
            (Pamuk sana {session.refills} kez can ödünç verdi, dert değil! 💗)
          </span>
        )}
      </div>

      {session.dailyCompleted && (
        <div className="anim-pop mt-4 w-full rounded-2xl bg-gradient-to-r from-amber-100 to-orange-100 p-4 text-sm font-bold text-orange-600 shadow-md">
          ☀️ Günlük görev tamam! +{dailyBonusXp} bonus XP · Seri: 🔥 {progress.daily.streak} gün
        </div>
      )}

      {loveNote && (
        <div className="mt-4 w-full rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 p-4 shadow-md">
          <p className="text-sm font-medium text-purple-700">💌 {loveNote}</p>
          <p className="mt-1 text-right text-xs font-bold text-pink-500">{SIGNATURE}</p>
        </div>
      )}

      {/* Butonlar */}
      <div className="mt-6 grid w-full gap-3">
        <PrimaryButton onClick={onRetry}>Tekrar Oyna 🔄</PrimaryButton>
        <div className="grid grid-cols-2 gap-3">
          <SoftButton onClick={onPath}>Harita 🗺️</SoftButton>
          <SoftButton onClick={onHome}>Ana Sayfa 🏠</SoftButton>
        </div>
      </div>
    </div>
  );
}
