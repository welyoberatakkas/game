/**
 * 🏠 ANA SAYFA
 * Öğren / Alıştırma / Tekrar / İlerleme + günlük görev + zayıf konu önerisi
 */

import { useState } from "react";
import Cat from "../components/Cat";
import { CatBubble, XpBar } from "../components/ui";
import { pickLoveNote, SIGNATURE } from "../data/loveNotes";
import { dueReviews, weakTopics, currentPathTopic } from "../lib/game";
import { todayKey, type Progress } from "../lib/storage";

export default function Home({
  progress,
  greeting,
  onLearn,
  onPractice,
  onReview,
  onProgress,
  onDaily,
}: {
  progress: Progress;
  greeting: string;
  onLearn: () => void;
  onPractice: () => void;
  onReview: () => void;
  onProgress: () => void;
  onDaily: () => void;
}) {
  const [loveNote, setLoveNote] = useState<string | null>(null);
  const dailyDone = progress.daily.lastCompletedDate === todayKey();
  const due = dueReviews(progress);
  const weak = weakTopics(progress);
  const next = currentPathTopic(progress);

  return (
    <div className="anim-slide-up">
      {/* Başlık */}
      <header className="mb-5 text-center">
        <div className="anim-float inline-block">
          <Cat mood="happy" size={110} />
        </div>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-purple-700">
          KPSS Kedili Macera
        </h1>
        <p className="mt-1 text-sm font-medium text-purple-400">
          Hoş geldin {progress.name} 🐾
        </p>
      </header>

      {/* Pamuk'un selamı */}
      <div className="mb-4">
        <CatBubble mood="happy" message={greeting} small />
      </div>

      {/* Durum kartı */}
      <div className="mb-4 rounded-3xl bg-white/80 p-4 shadow-md backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <XpBar xp={progress.xp} />
          <div className="flex items-center gap-3 text-sm font-bold">
            <span className="text-amber-500">⭐ {progress.score.toLocaleString("tr-TR")}</span>
            <span className="text-orange-500">🔥 {progress.daily.streak} gün</span>
          </div>
        </div>
      </div>

      {/* Tekrar önerisi — yanlışlardan öğrenilen zayıf konular */}
      {(due.length > 0 || weak.length > 0) && (
        <button
          onClick={onReview}
          className="mb-4 w-full rounded-3xl border-2 border-dashed border-orange-200 bg-orange-50/80 p-4 text-left shadow-sm transition hover:shadow-md active:scale-[0.98]"
        >
          <div className="text-sm font-extrabold text-orange-600">🔔 Pamuk'un önerisi</div>
          <div className="mt-1 text-sm font-medium text-orange-500">
            {due.length > 0 && `Bugün tekrar zamanı gelen ${due.length} soru var. `}
            {weak.length > 0 && `Birlikte çalışalım: ${weak.slice(0, 2).map((t) => t.name).join(", ")}.`}
          </div>
        </button>
      )}

      {/* Günlük görev */}
      <button
        onClick={onDaily}
        className="mb-4 w-full rounded-3xl bg-gradient-to-r from-pink-400 to-purple-400 p-5 text-left text-white shadow-lg transition hover:shadow-xl active:scale-[0.98]"
      >
        <div className="text-lg font-extrabold">☀️ Günlük Görev {dailyDone && "✅"}</div>
        <div className="text-sm text-pink-50">
          {dailyDone
            ? "Bugünkü görev tamam! İstersen yine de çözebilirsin 😸"
            : "10 karışık soru · bitirene bonus XP ve seri!"}
        </div>
      </button>

      {/* Ana menü */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onLearn}
          className="rounded-3xl bg-white/90 p-4 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-2xl">📚</div>
          <div className="mt-1 font-extrabold text-purple-700">Öğren</div>
          <div className="text-xs text-purple-400">
            Sıradaki durak: {next.emoji} {next.name}
          </div>
        </button>
        <button
          onClick={onPractice}
          className="rounded-3xl bg-white/90 p-4 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-2xl">✏️</div>
          <div className="mt-1 font-extrabold text-purple-700">Alıştırma</div>
          <div className="text-xs text-purple-400">Açık konularda soru çöz</div>
        </button>
        <button
          onClick={onReview}
          className="rounded-3xl bg-white/90 p-4 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-2xl">🔁</div>
          <div className="mt-1 font-extrabold text-purple-700">
            Tekrar
            {due.length > 0 && (
              <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-500">
                {due.length}
              </span>
            )}
          </div>
          <div className="text-xs text-purple-400">Yanlışlar geri geliyor</div>
        </button>
        <button
          onClick={onProgress}
          className="rounded-3xl bg-white/90 p-4 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
        >
          <div className="text-2xl">📈</div>
          <div className="mt-1 font-extrabold text-purple-700">İlerleme</div>
          <div className="text-xs text-purple-400">İstatistikler ve yıldızlar</div>
        </button>
      </div>

      {/* Sürpriz not 💌 */}
      <div className="mt-5 text-center">
        {loveNote ? (
          <div className="anim-pop rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 p-5 shadow-md">
            <p className="text-sm font-medium leading-relaxed text-purple-700">{loveNote}</p>
            <p className="mt-2 text-right text-xs font-bold text-pink-500">{SIGNATURE}</p>
            <button
              onClick={() => setLoveNote(null)}
              className="mt-3 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-purple-500 shadow-sm active:scale-95"
            >
              Kapat 💜
            </button>
          </div>
        ) : (
          <button
            onClick={() => setLoveNote(pickLoveNote())}
            className="rounded-full bg-white/70 px-5 py-2 text-sm font-bold text-pink-500 shadow-sm transition hover:bg-white active:scale-95"
          >
            💌 Sürpriz not
          </button>
        )}
      </div>

      <p className="mt-5 text-center text-xs text-purple-300">
        Sevgiyle hazırlandı 💜 Pamuk hep yanında!
      </p>
    </div>
  );
}
