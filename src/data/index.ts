/**
 * 📦 İÇERİK TOPLAYICI
 * -------------------
 * Tüm konuları (Sıfırdan Başla + KPSS) ve dersleri tek yerden sunar.
 * Konu SIRASI önemlidir: kilit açma sistemi bu sırayı takip eder.
 */

import { TOPICS, type Question, type Topic } from "./questions";
import { KPSS_EXTRA } from "./kpssExtra";
import { ZERO_TOPICS } from "./zeroTopics";
import { LESSONS, type Lesson } from "./lessons";

export type { Question, Topic, Lesson };
export type { Difficulty } from "./questions";

/** KPSS konuları: ana sorular + ek sorular birleşik */
export const KPSS_TOPICS: Topic[] = TOPICS.map((t) => ({
  ...t,
  questions: [...t.questions, ...(KPSS_EXTRA[t.id] ?? [])],
}));

export interface Section {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  topics: Topic[];
}

export const SECTIONS: Section[] = [
  {
    id: "zero",
    title: "Sıfırdan Başla",
    subtitle: "Hiçbir şey hatırlamıyorum diyorsan tam yerindesin!",
    emoji: "🌱",
    topics: ZERO_TOPICS,
  },
  {
    id: "kpss",
    title: "KPSS Konuları",
    subtitle: "Temeller sağlam, şimdi sınav soruları!",
    emoji: "🎯",
    topics: KPSS_TOPICS,
  },
];

/** Kilit sırası: önce Sıfırdan Başla, sonra KPSS konuları */
export const TOPIC_PATH: Topic[] = SECTIONS.flatMap((s) => s.topics);

/** id → soru (tekrar kutusu ve defter için) */
export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  TOPIC_PATH.flatMap((t) => t.questions.map((q) => [q.id, q]))
);

/** id → konu */
const TOPIC_BY_QUESTION: Record<string, Topic> = Object.fromEntries(
  TOPIC_PATH.flatMap((t) => t.questions.map((q) => [q.id, t]))
);

export function topicOfQuestion(questionId: string): Topic | undefined {
  return TOPIC_BY_QUESTION[questionId];
}

export function topicById(topicId: string): Topic | undefined {
  return TOPIC_PATH.find((t) => t.id === topicId);
}

export function lessonOf(topicId: string): Lesson | undefined {
  return LESSONS[topicId];
}
