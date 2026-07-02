/**
 * ✏️ ALIŞTIRMA EKRANI
 * Kilidi açık istediğin konuda serbest soru çözme.
 */

import Cat from "../components/Cat";
import { BackButton } from "../components/ui";
import { SECTIONS } from "../data";
import { isTopicUnlocked, starsOf, topicProgressOf } from "../lib/game";
import type { Progress } from "../lib/storage";

export default function Practice({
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
          <h2 className="text-2xl font-extrabold text-purple-700">Alıştırma</h2>
          <p className="text-sm text-purple-400">Hangi konuyu çalışalım miyav?</p>
        </div>
      </div>

      {SECTIONS.map((section) => (
        <div key={section.id} className="mb-5">
          <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-purple-400">
            {section.emoji} {section.title}
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {section.topics.map((topic) => {
              const unlocked = isTopicUnlocked(progress, topic.id);
              const tp = topicProgressOf(progress, topic.id);
              const total = tp.correct + tp.wrong;
              const pct = total > 0 ? Math.round((tp.correct / total) * 100) : null;
              const stars = starsOf(progress, topic.id);
              return (
                <button
                  key={topic.id}
                  disabled={!unlocked}
                  onClick={() => onSelect(topic.id)}
                  className={`rounded-3xl p-4 text-left shadow-md transition ${
                    unlocked
                      ? `bg-gradient-to-br ${topic.color} hover:shadow-lg active:scale-[0.98]`
                      : "bg-white/50 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{unlocked ? topic.emoji : "🔒"}</span>
                    {unlocked && pct !== null && (
                      <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-bold text-purple-600">
                        %{pct} başarı
                      </span>
                    )}
                  </div>
                  <div className={`mt-2 font-extrabold ${unlocked ? "text-purple-800" : "text-purple-300"}`}>
                    {topic.name}
                  </div>
                  <div className="text-xs font-medium text-purple-500">
                    {unlocked ? (
                      <>
                        {topic.questions.length} soru
                        {stars > 0 && (
                          <span className="ml-1">
                            {"⭐".repeat(stars)}
                          </span>
                        )}
                      </>
                    ) : (
                      "Öğrenme yolunda açılır"
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
