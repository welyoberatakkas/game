/**
 * 🗺️ ÖĞRENME YOLU (harita)
 * Konular sırayla açılır: ders + 1 quiz tamamlanınca sıradaki kilit açılır.
 */

import { useState } from "react";
import Cat from "../components/Cat";
import { BackButton } from "../components/ui";
import { SECTIONS, type Topic } from "../data";
import { isTopicCompleted, isTopicUnlocked, starsOf, topicProgressOf } from "../lib/game";
import type { Progress } from "../lib/storage";

export default function Path({
  progress,
  onBack,
  onLesson,
  onQuiz,
}: {
  progress: Progress;
  onBack: () => void;
  onLesson: (topicId: string) => void;
  onQuiz: (topicId: string) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="anim-slide-up">
      <BackButton onClick={onBack} />
      <div className="mb-4 flex items-center gap-3">
        <Cat mood="excited" size={56} />
        <div>
          <h2 className="text-2xl font-extrabold text-purple-700">Öğrenme Yolu</h2>
          <p className="text-sm text-purple-400">Adım adım, acele yok miyav!</p>
        </div>
      </div>

      {SECTIONS.map((section) => (
        <div key={section.id} className="mb-6">
          <div className="mb-3 rounded-2xl bg-white/70 px-4 py-3 shadow-sm">
            <div className="font-extrabold text-purple-700">
              {section.emoji} {section.title}
            </div>
            <div className="text-xs font-medium text-purple-400">{section.subtitle}</div>
          </div>

          <div className="relative ml-5 border-l-4 border-dotted border-purple-200 pl-5">
            {section.topics.map((topic) => (
              <PathNode
                key={topic.id}
                topic={topic}
                progress={progress}
                open={openId === topic.id}
                onToggle={() =>
                  isTopicUnlocked(progress, topic.id) &&
                  setOpenId(openId === topic.id ? null : topic.id)
                }
                onLesson={() => onLesson(topic.id)}
                onQuiz={() => onQuiz(topic.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function PathNode({
  topic,
  progress,
  open,
  onToggle,
  onLesson,
  onQuiz,
}: {
  topic: Topic;
  progress: Progress;
  open: boolean;
  onToggle: () => void;
  onLesson: () => void;
  onQuiz: () => void;
}) {
  const unlocked = isTopicUnlocked(progress, topic.id);
  const completed = isTopicCompleted(progress, topic.id);
  const tp = topicProgressOf(progress, topic.id);
  const stars = starsOf(progress, topic.id);
  const isCurrent = unlocked && !completed;

  return (
    <div className="relative mb-3">
      {/* Yol üzerindeki nokta */}
      <span
        className={`absolute -left-[31px] top-5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
          completed
            ? "bg-emerald-400 text-white"
            : isCurrent
              ? "bg-pink-400 text-white ring-4 ring-pink-200"
              : "bg-purple-200"
        }`}
      >
        {completed ? "✓" : ""}
      </span>

      <button
        onClick={onToggle}
        className={`w-full rounded-3xl p-4 text-left shadow-md transition active:scale-[0.99] ${
          unlocked
            ? `bg-gradient-to-br ${topic.color} hover:shadow-lg`
            : "bg-white/50 opacity-70"
        } ${isCurrent ? "ring-2 ring-pink-300" : ""}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{unlocked ? topic.emoji : "🔒"}</span>
            <div>
              <div className={`font-extrabold ${unlocked ? "text-purple-800" : "text-purple-300"}`}>
                {topic.name}
              </div>
              <div className="text-xs font-medium text-purple-500">
                {!unlocked
                  ? "Önceki konuyu bitirince açılır"
                  : !tp.lessonDone
                    ? "📖 Ders seni bekliyor"
                    : `${topic.questions.length} soru · ${tp.quizzesDone} quiz çözüldü`}
              </div>
            </div>
          </div>
          {unlocked && (
            <div className="text-sm">
              {[1, 2, 3].map((s) => (
                <span key={s} className={s <= stars ? "" : "opacity-25 grayscale"}>
                  ⭐
                </span>
              ))}
            </div>
          )}
        </div>
      </button>

      {/* Seçilince açılan eylemler */}
      {open && unlocked && (
        <div className="anim-slide-up mt-2 flex gap-2">
          <button
            onClick={onLesson}
            className="flex-1 rounded-2xl bg-white py-3 text-sm font-extrabold text-purple-600 shadow-md transition hover:shadow-lg active:scale-[0.98]"
          >
            📖 {tp.lessonDone ? "Dersi Tekrar Oku" : "Derse Başla"}
          </button>
          {tp.lessonDone && (
            <button
              onClick={onQuiz}
              className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3 text-sm font-extrabold text-white shadow-md transition hover:shadow-lg active:scale-[0.98]"
            >
              ✏️ Soru Çöz
            </button>
          )}
        </div>
      )}
    </div>
  );
}
