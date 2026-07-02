/**
 * 📈 İLERLEME EKRANI
 * Seviye, istatistikler, konu yıldızları ve sıfırlama.
 */

import { useState } from "react";
import Cat from "../components/Cat";
import { BackButton } from "../components/ui";
import { TOPIC_PATH } from "../data";
import { isTopicCompleted, starsOf, topicProgressOf, weakTopics } from "../lib/game";
import { levelFromXp, xpIntoLevel, XP_PER_LEVEL, type Progress } from "../lib/storage";

export default function ProgressScreen({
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
  const completedCount = TOPIC_PATH.filter((t) => isTopicCompleted(progress, t.id)).length;
  const weak = weakTopics(progress);

  return (
    <div className="anim-slide-up">
      <BackButton onClick={onBack} />
      <div className="mb-4 flex items-center gap-3">
        <Cat mood="cool" size={56} />
        <div>
          <h2 className="text-2xl font-extrabold text-purple-700">İlerlemem</h2>
          <p className="text-sm text-purple-400">Bak ne kadar yol geldik, {progress.name}!</p>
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
          <div className="text-2xl font-extrabold text-emerald-500">
            {completedCount}/{TOPIC_PATH.length}
          </div>
          <div className="text-xs font-bold text-purple-400">Konu Bitti 📚</div>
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
          <div className="text-2xl font-extrabold text-sky-500">{progress.totalCorrect}</div>
          <div className="text-xs font-bold text-purple-400">Toplam Doğru ✓</div>
        </div>
      </div>

      {/* Zayıf konular */}
      {weak.length > 0 && (
        <div className="mt-4 rounded-3xl bg-orange-50/80 p-4 shadow-sm">
          <div className="text-sm font-extrabold text-orange-600">💪 Güçlenmesi gerekenler</div>
          <div className="mt-1 text-sm font-medium text-orange-500">
            {weak.map((t) => `${t.emoji} ${t.name}`).join(" · ")}
          </div>
        </div>
      )}

      {/* Konu bazlı ilerleme */}
      <h3 className="mb-2 mt-6 text-sm font-extrabold uppercase tracking-wide text-purple-400">
        Konu Başarıları 📚
      </h3>
      <div className="grid gap-2">
        {TOPIC_PATH.map((topic) => {
          const tp = topicProgressOf(progress, topic.id);
          const total = tp.correct + tp.wrong;
          const pct = total > 0 ? Math.round((tp.correct / total) * 100) : 0;
          const stars = starsOf(progress, topic.id);
          return (
            <div key={topic.id} className="rounded-2xl bg-white/90 p-3 shadow-sm">
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-purple-700">
                  {topic.emoji} {topic.name}
                  {stars > 0 && <span className="ml-1 text-xs">{"⭐".repeat(stars)}</span>}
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
              Emin misin? Tüm XP, puan ve tekrar kutusu silinecek! 🙀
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
