/**
 * 📖 DERS EKRANI
 * Sade anlatım → kurallar → çözümlü örnekler → sık hatalar → "Hazırım!"
 */

import Cat from "../components/Cat";
import { BackButton, CatBubble, Confetti, PrimaryButton, SoftButton } from "../components/ui";
import { lessonOf, topicById } from "../data";
import { pickLoveNote, SIGNATURE } from "../data/loveNotes";
import type { Progress } from "../lib/storage";

export function LessonScreen({
  topicId,
  onBack,
  onReady,
}: {
  topicId: string;
  onBack: () => void;
  onReady: () => void;
}) {
  const topic = topicById(topicId);
  const lesson = lessonOf(topicId);
  if (!topic || !lesson) return null;

  return (
    <div className="anim-slide-up pb-4">
      <BackButton onClick={onBack} label="Haritaya Dön" />

      <div className={`rounded-3xl bg-gradient-to-br ${topic.color} p-5 shadow-md`}>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{topic.emoji}</span>
          <div>
            <h2 className="text-2xl font-extrabold text-purple-800">{topic.name}</h2>
            <p className="text-xs font-bold uppercase tracking-wide text-purple-500">Mini Ders</p>
          </div>
        </div>
      </div>

      {/* Pamuk anlatıyor */}
      <div className="mt-4 rounded-3xl bg-white/90 p-5 shadow-md">
        <div className="mb-3 flex items-center gap-2">
          <Cat mood="happy" size={44} />
          <span className="text-sm font-extrabold uppercase tracking-wide text-purple-400">
            Pamuk anlatıyor
          </span>
        </div>
        {lesson.intro.map((p, i) => (
          <p key={i} className="mb-3 text-sm font-medium leading-relaxed text-purple-800 last:mb-0">
            {p}
          </p>
        ))}
      </div>

      {/* Kurallar */}
      <div className="mt-4 rounded-3xl bg-white/90 p-5 shadow-md">
        <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-purple-400">
          🗝️ Aklında kalsın
        </h3>
        <ul className="space-y-2.5">
          {lesson.rules.map((r, i) => (
            <li key={i} className="flex gap-2 text-sm font-medium leading-relaxed text-purple-800">
              <span className="mt-0.5 shrink-0 text-pink-400">🐾</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Çözümlü örnekler */}
      <div className="mt-4 rounded-3xl bg-white/90 p-5 shadow-md">
        <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-purple-400">
          ✏️ Birlikte çözelim
        </h3>
        <div className="space-y-3">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="rounded-2xl bg-purple-50/70 p-4">
              <div className="text-sm font-bold text-purple-800">
                Örnek {i + 1}: {ex.problem}
              </div>
              <div className="mt-2 rounded-xl bg-white p-3 text-sm font-medium leading-relaxed text-emerald-700">
                💡 {ex.solution}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sık hatalar */}
      <div className="mt-4 rounded-3xl border-2 border-dashed border-rose-200 bg-rose-50/60 p-5">
        <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-rose-400">
          ⚠️ Bunlara dikkat
        </h3>
        <ul className="space-y-2.5">
          {lesson.mistakes.map((m, i) => (
            <li key={i} className="flex gap-2 text-sm font-medium leading-relaxed text-rose-600">
              <span className="mt-0.5 shrink-0">✗</span>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        <CatBubble mood="excited" message="Hazır hissettiğinde sorulara geçelim. Acele yok, istersen bir daha oku! 🐾" small />
      </div>

      <div className="mt-4">
        <PrimaryButton onClick={onReady}>Hazırım, sorulara geç! 💪</PrimaryButton>
      </div>
    </div>
  );
}

/**
 * 🎁 DERS ÖDÜLÜ — ders ilk kez bitirilince gösterilen minik kutlama
 */
export function LessonReward({
  topicId,
  progress,
  xpGained,
  onQuiz,
  onPath,
}: {
  topicId: string;
  progress: Progress;
  xpGained: number;
  onQuiz: () => void;
  onPath: () => void;
}) {
  const topic = topicById(topicId);
  const note = pickLoveNote();

  return (
    <div className="anim-slide-up flex flex-col items-center pt-10 text-center">
      <Confetti />
      <div className="anim-float">
        <Cat mood="love" size={130} />
      </div>
      <h2 className="mt-3 text-2xl font-extrabold text-purple-700">Ders Tamamlandı! 🎉</h2>
      <p className="mt-1 text-sm font-medium text-purple-500">
        {topic?.emoji} {topic?.name} artık cebinde, {progress.name}!
      </p>
      <div className="anim-pop mt-4 rounded-full bg-purple-100 px-5 py-2 text-sm font-extrabold text-purple-600">
        +{xpGained} XP 📚
      </div>

      <div className="mt-5 w-full rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 p-5 shadow-md">
        <p className="text-sm font-medium leading-relaxed text-purple-700">💌 {note}</p>
        <p className="mt-2 text-right text-xs font-bold text-pink-500">{SIGNATURE}</p>
      </div>

      <div className="mt-6 grid w-full gap-3">
        <PrimaryButton onClick={onQuiz}>Öğrendiklerimi Dene! ✏️</PrimaryButton>
        <SoftButton onClick={onPath}>Haritaya Dön 🗺️</SoftButton>
      </div>
    </div>
  );
}
