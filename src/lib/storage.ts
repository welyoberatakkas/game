/**
 * 💾 İLERLEME KAYDI (localStorage)
 * --------------------------------
 * Tüm oyun ilerlemesi tarayıcıda saklanır; sunucu ya da giriş gerekmez.
 */

export interface TopicProgress {
  correct: number;
  wrong: number;
  /** Ders okundu mu? */
  lessonDone: boolean;
  /** Bu konuda tamamlanan quiz sayısı */
  quizzesDone: number;
  /** En iyi doğruluk oranı (0-1) */
  bestAccuracy: number;
}

/** Aralıklı tekrar (spaced repetition) kaydı */
export interface ReviewEntry {
  questionId: string;
  /** Oyuncunun en son seçtiği yanlış şık */
  chosenIndex: number;
  /** İlk eklendiği gün (YYYY-MM-DD) */
  addedDate: string;
  /** Bir sonraki tekrar günü (YYYY-MM-DD) */
  due: string;
  /** Mevcut tekrar aralığı (gün) — doğru bilindikçe 2 katına çıkar */
  intervalDays: number;
}

export type Confidence = "yeni" | "biraz" | "iyi";

export interface Progress {
  onboarded: boolean;
  name: string;
  confidence: Confidence | null;
  xp: number;
  score: number;
  bestCombo: number;
  totalCorrect: number;
  totalWrong: number;
  /** konu id → ilerleme */
  topics: Record<string, TopicProgress>;
  /** yanlışların aralıklı tekrar kutusu */
  review: ReviewEntry[];
  daily: {
    lastCompletedDate: string | null;
    streak: number;
  };
}

const STORAGE_KEY = "kpss-kedili-macera-v2";

export const XP_PER_LEVEL = 100;

export function levelFromXp(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

/** Bir sonraki seviyeye kalan ilerleme (0-100 arası XP) */
export function xpIntoLevel(xp: number): number {
  return xp % XP_PER_LEVEL;
}

export function emptyTopicProgress(): TopicProgress {
  return { correct: 0, wrong: 0, lessonDone: false, quizzesDone: 0, bestAccuracy: 0 };
}

export function defaultProgress(): Progress {
  return {
    onboarded: false,
    name: "",
    confidence: null,
    xp: 0,
    score: 0,
    bestCombo: 0,
    totalCorrect: 0,
    totalWrong: 0,
    topics: {},
    review: [],
    daily: { lastCompletedDate: null, streak: 0 },
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    // Eski kayıtlarla uyumluluk için varsayılanlarla birleştir
    return {
      ...defaultProgress(),
      ...parsed,
      daily: { ...defaultProgress().daily, ...parsed.daily },
    };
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
  return dateKey(new Date());
}

/** Dünün tarihi */
export function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
}

/** Bugünden n gün sonrası */
export function daysFromNowKey(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return dateKey(d);
}

function dateKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
