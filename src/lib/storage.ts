/**
 * 💾 İLERLEME KAYDI (localStorage)
 * --------------------------------
 * Tüm oyun ilerlemesi tarayıcıda saklanır; sunucu ya da giriş gerekmez.
 */

export interface TopicStat {
  correct: number;
  wrong: number;
}

export interface WrongEntry {
  questionId: string;
  /** Oyuncunun seçtiği yanlış şık */
  chosenIndex: number;
  /** YYYY-MM-DD */
  date: string;
}

export interface Progress {
  xp: number;
  score: number;
  bestCombo: number;
  totalCorrect: number;
  totalWrong: number;
  /** konu id -> istatistik */
  topicStats: Record<string, TopicStat>;
  wrongBook: WrongEntry[];
  daily: {
    /** Günlük görevin en son tamamlandığı gün (YYYY-MM-DD) */
    lastCompletedDate: string | null;
    streak: number;
  };
}

const STORAGE_KEY = "kpss-kedili-macera-v1";

export const XP_PER_LEVEL = 100;

export function levelFromXp(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

/** Bir sonraki seviyeye kalan ilerleme (0-100 arası XP) */
export function xpIntoLevel(xp: number): number {
  return xp % XP_PER_LEVEL;
}

export function defaultProgress(): Progress {
  return {
    xp: 0,
    score: 0,
    bestCombo: 0,
    totalCorrect: 0,
    totalWrong: 0,
    topicStats: {},
    wrongBook: [],
    daily: { lastCompletedDate: null, streak: 0 },
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    // Eski kayıtlarla uyumluluk için varsayılanlarla birleştir
    return { ...defaultProgress(), ...parsed, daily: { ...defaultProgress().daily, ...parsed.daily } };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage kullanılamıyorsa (ör. gizli sekme kısıtı) sessizce geç
  }
}

export function resetProgress(): Progress {
  const fresh = defaultProgress();
  saveProgress(fresh);
  return fresh;
}

/** Bugünün tarihi YYYY-MM-DD biçiminde (yerel saat) */
export function todayKey(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Dünün tarihi YYYY-MM-DD biçiminde */
export function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
