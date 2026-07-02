/**
 * 🎮 Oyun kuralları: kilit açma, yıldızlar, zayıf konular, tekrar kutusu
 */

import { TOPIC_PATH, topicById, type Question, type Topic } from "../data";
import {
  emptyTopicProgress,
  todayKey,
  type Progress,
  type ReviewEntry,
  type TopicProgress,
} from "./storage";
import type { AdaptiveState } from "./adaptive";
import type { CatMood } from "../components/Cat";

export function topicProgressOf(p: Progress, topicId: string): TopicProgress {
  return p.topics[topicId] ?? emptyTopicProgress();
}

/** Konu tamamlandı mı? (ders okundu + en az 1 quiz bitirildi) */
export function isTopicCompleted(p: Progress, topicId: string): boolean {
  const tp = topicProgressOf(p, topicId);
  return tp.lessonDone && tp.quizzesDone >= 1;
}

/** Kilit sistemi: bir konu, yoldaki bir önceki konu tamamlanınca açılır */
export function isTopicUnlocked(p: Progress, topicId: string): boolean {
  const idx = TOPIC_PATH.findIndex((t) => t.id === topicId);
  if (idx <= 0) return true;
  return isTopicCompleted(p, TOPIC_PATH[idx - 1].id);
}

/** Yolda sırada olan (açık ama tamamlanmamış ilk) konu */
export function currentPathTopic(p: Progress): Topic {
  return TOPIC_PATH.find((t) => !isTopicCompleted(p, t.id)) ?? TOPIC_PATH[TOPIC_PATH.length - 1];
}

/** En iyi doğruluğa göre 0-3 yıldız */
export function starsOf(p: Progress, topicId: string): number {
  const tp = topicProgressOf(p, topicId);
  if (tp.quizzesDone === 0) return 0;
  if (tp.bestAccuracy >= 0.8) return 3;
  if (tp.bestAccuracy >= 0.5) return 2;
  return 1;
}

/** Zayıf konular: yeterince denenmiş (6+) ve doğruluğu düşük (%65 altı), en zayıftan sıralı */
export function weakTopics(p: Progress): Topic[] {
  return TOPIC_PATH.filter((t) => {
    const tp = topicProgressOf(p, t.id);
    const total = tp.correct + tp.wrong;
    return total >= 6 && tp.correct / total < 0.65;
  }).sort((a, b) => {
    const acc = (t: Topic) => {
      const tp = topicProgressOf(p, t.id);
      return tp.correct / (tp.correct + tp.wrong);
    };
    return acc(a) - acc(b);
  });
}

/** Bugün tekrar zamanı gelmiş sorular */
export function dueReviews(p: Progress): ReviewEntry[] {
  const today = todayKey();
  return p.review.filter((r) => r.due <= today);
}

// ─── Quiz oturumu tipleri (App ve ekranlar arasında paylaşılır) ───

export type QuizMode =
  | { kind: "topic"; topicId: string }
  | { kind: "daily" }
  | { kind: "review" };

export interface QuizSession {
  mode: QuizMode;
  /** topic/daily modlarında uyarlanabilir motor */
  adaptive: AdaptiveState | null;
  /** review modunda sabit soru sırası */
  queue: Question[] | null;
  current: Question;
  /** Kaç soru cevaplandı (0 tabanlı gösterge için) */
  index: number;
  total: number;
  hearts: number;
  /** Pamuk kaç kez can yeniledi */
  refills: number;
  combo: number;
  correctCount: number;
  wrongCount: number;
  xpEarned: number;
  scoreEarned: number;
  answered: number | null;
  catMessage: string;
  catMood: CatMood;
  leveledUpTo: number | null;
  heartJustLost: boolean;
  dailyCompleted: boolean;
}

export function modeTitle(mode: QuizMode): string {
  if (mode.kind === "daily") return "☀️ Günlük Görev";
  if (mode.kind === "review") return "🔁 Tekrar Zamanı";
  const t = topicById(mode.topicId);
  return `${t?.emoji ?? "📚"} ${t?.name ?? "Konu"}`;
}
