/**
 * 🔁 TEKRAR EKRANI (aralıklı tekrar + zayıf konular)
 * Yanlış yapılan sorular buraya düşer ve zamanı gelince geri gelir.
 */

import { useState } from "react";
import Cat from "../components/Cat";
import { BackButton, PrimaryButton } from "../components/ui";
import { QUESTION_MAP, topicOfQuestion } from "../data";
import { dueReviews, weakTopics } from "../lib/game";
import type { Progress } from "../lib/storage";

export default function Review({
  progress,
  onBack,
  onStartReview,
  onPracticeTopic,
  onRemove,
}: {
  progress: Progress;
  onBack: () => void;
  onStartReview: () => void;
  onPracticeTopic: (topicId: string) => void;
  onRemove: (questionId: string) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const due = dueReviews(progress);
  const weak = weakTopics(progress);
  const upcoming = progress.review.filter((r) => !due.includes(r));

  return (
    <div className="anim-slide-up">
      <BackButton onClick={onBack} />
      <div className="mb-4 flex items-center gap-3">
        <Cat mood={progress.review.length === 0 ? "love" : "thinking"} size={56} />
        <div>
          <h2 className="text-2xl font-extrabold text-purple-700">Tekrar Zamanı</h2>
          <p className="text-sm text-purple-400">
            {progress.review.length === 0
              ? "Tekrar kutusu bomboş, miyav! 🌸"
              : "Yanlışlar unutulmadan geri gelir, bu bilimsel! 🐾"}
          </p>
        </div>
      </div>

      {/* Zayıf konu önerileri */}
      {weak.length > 0 && (
        <div className="mb-4 rounded-3xl bg-orange-50/80 p-4 shadow-sm">
          <div className="text-sm font-extrabold text-orange-600">
            📌 Bugün şunları tekrar edelim:
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {weak.slice(0, 3).map((t) => (
              <button
                key={t.id}
                onClick={() => onPracticeTopic(t.id)}
                className="rounded-full bg-white px-4 py-2 text-sm font-bold text-orange-500 shadow-sm transition hover:shadow-md active:scale-95"
              >
                {t.emoji} {t.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bugün tekrarı gelenler */}
      {due.length > 0 ? (
        <div className="mb-4">
          <PrimaryButton onClick={onStartReview}>
            Tekrara Başla ({due.length} soru) 🔁
          </PrimaryButton>
          <p className="mt-2 text-center text-xs text-purple-400">
            Doğru bildikçe sorular seyrekleşir; 3 kez üst üste bilince kutudan çıkar!
          </p>
        </div>
      ) : (
        progress.review.length > 0 && (
          <div className="mb-4 rounded-3xl bg-white/80 p-5 text-center shadow-md">
            <div className="text-3xl">😌</div>
            <p className="mt-2 text-sm font-bold text-purple-600">Bugünlük tekrar yok!</p>
            <p className="mt-1 text-xs text-purple-400">
              {upcoming.length} soru sırasını bekliyor — zamanı gelince Pamuk haber verir.
            </p>
          </div>
        )
      )}

      {progress.review.length === 0 && (
        <div className="rounded-3xl bg-white/80 p-8 text-center shadow-md">
          <div className="text-5xl">🎀</div>
          <p className="mt-3 font-bold text-purple-600">Hiç bekleyen tekrar yok!</p>
          <p className="mt-1 text-sm text-purple-400">
            Soru çözerken yanlış yaptıkların buraya düşer; ertesi gün, sonra 2 gün sonra, sonra 4
            gün sonra karşına çıkar. Böylece beynin unutamaz! 🧠💜
          </p>
        </div>
      )}

      {/* Kutudaki sorular listesi */}
      {progress.review.length > 0 && (
        <>
          <h3 className="mb-2 mt-4 text-sm font-extrabold uppercase tracking-wide text-purple-400">
            Kutudaki sorular ({progress.review.length})
          </h3>
          <div className="grid gap-3">
            {[...due, ...upcoming].map((entry) => {
              const q = QUESTION_MAP[entry.questionId];
              if (!q) return null;
              const topic = topicOfQuestion(q.id);
              const open = openId === q.id;
              const isDue = due.includes(entry);
              return (
                <div key={q.id} className="overflow-hidden rounded-2xl bg-white/90 shadow-md">
                  <button onClick={() => setOpenId(open ? null : q.id)} className="w-full p-4 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-purple-400">
                        {topic?.emoji} {topic?.name}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isDue ? "bg-orange-100 text-orange-500" : "bg-purple-50 text-purple-400"
                        }`}
                      >
                        {isDue ? "Bugün tekrar! 🔔" : `Sırada: ${entry.due}`}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-purple-800">{q.text}</p>
                  </button>
                  {open && (
                    <div className="anim-slide-up border-t border-purple-50 px-4 pb-4 pt-3">
                      <p className="text-xs font-semibold text-rose-500">
                        Son cevabın: {q.choices[entry.chosenIndex]}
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
                        Öğrendim, kutudan çıkar ✓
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
