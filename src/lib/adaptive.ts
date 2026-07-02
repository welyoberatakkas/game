/**
 * 🎚️ UYARLANABİLİR ZORLUK MOTORU
 * -------------------------------
 * - Quiz her zaman KOLAY sorularla başlar.
 * - Üst üste 3 doğru → zorluk bir kademe artar (kolay → orta → zor).
 * - Yanlış cevap → zorluk bir kademe düşer (ceza değil, destek!).
 * - O zorlukta soru kalmadıysa önce daha kolay, sonra daha zor havuzdan seçilir.
 */

import type { Difficulty, Question } from "../data";

const LADDER: Difficulty[] = ["easy", "medium", "hard"];
const STREAK_TO_LEVEL_UP = 3;

export interface AdaptiveState {
  pool: Question[];
  askedIds: string[];
  /** 0 = kolay, 1 = orta, 2 = zor */
  level: number;
  /** Mevcut üst üste doğru sayısı (zorluk artırmak için) */
  streak: number;
  /** Hedeflenen toplam soru sayısı */
  total: number;
}

export function createAdaptive(pool: Question[], total: number): AdaptiveState {
  return {
    pool,
    askedIds: [],
    level: 0,
    streak: 0,
    total: Math.min(total, pool.length),
  };
}

/** Sıradaki soruyu seçer; havuz bittiyse null döner */
export function pickNext(state: AdaptiveState): Question | null {
  if (state.askedIds.length >= state.total) return null;
  const remaining = state.pool.filter((q) => !state.askedIds.includes(q.id));
  if (remaining.length === 0) return null;

  // Önce mevcut seviye, sonra kolaya doğru, en son zora doğru dene
  const order: Difficulty[] = [];
  for (let l = state.level; l >= 0; l--) order.push(LADDER[l]);
  for (let l = state.level + 1; l < LADDER.length; l++) order.push(LADDER[l]);

  for (const diff of order) {
    const candidates = remaining.filter((q) => q.difficulty === diff);
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)];
    }
  }
  return remaining[Math.floor(Math.random() * remaining.length)];
}

/** Cevaptan sonra durumu günceller */
export function recordAnswer(state: AdaptiveState, questionId: string, correct: boolean): AdaptiveState {
  const askedIds = [...state.askedIds, questionId];
  if (correct) {
    const streak = state.streak + 1;
    if (streak >= STREAK_TO_LEVEL_UP && state.level < LADDER.length - 1) {
      // 3 doğru üst üste → yavaşça zorlaştır
      return { ...state, askedIds, level: state.level + 1, streak: 0 };
    }
    return { ...state, askedIds, streak };
  }
  // Yanlışta bir kademe kolaylaştır (asla cezalandırma!)
  return { ...state, askedIds, level: Math.max(0, state.level - 1), streak: 0 };
}
