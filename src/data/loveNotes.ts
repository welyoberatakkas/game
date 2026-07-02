/**
 * 💌 ONA ÖZEL MESAJLAR
 * ---------------------
 * Bu dosya tamamen sana ait! Buradaki metinleri kendi cümlelerinle
 * değiştir — oyun bunları özel anlarda ona gösterecek.
 *
 * - INTRO_LOVE: Oyuna ilk girişte gösterilen "seni seviyorum" ekranı
 * - LOVE_NOTES: Ders bitişlerinde, ödül ekranlarında ve ara sıra
 *   ana sayfada gösterilen küçük notlar. İstediğin kadar ekle!
 */

/** İmza — mesajların altında görünür */
export const SIGNATURE = "— Seni çok seven biri 💜";

/** Oyuna ilk girişteki özel ekran (satır satır gösterilir) */
export const INTRO_LOVE: string[] = [
  "Bu oyunu senin için yaptım. 💜",
  "Çünkü sen bir şeye emek verince dünyanın en güzel halini alıyorsun.",
  "Matematikten korkmana hiç gerek yok — sıfırdan, birlikte, adım adım gideceğiz.",
  "Yanında ben varım, bir de Pamuk. 🐱",
  "Seni seviyorum. İyi ki varsın.",
];

/** Küçük sürpriz notlar — ödül ekranlarında rastgele biri gösterilir */
export const LOVE_NOTES: string[] = [
  "Bugün de bir adım attın. Seninle gurur duyuyorum. 💜",
  "Sen çalışırken dünyanın en tatlı hali oluyorsun, haberin olsun.",
  "Zorlandığın anlar da yolculuğun parçası. Hep yanındayım.",
  "Bu soruları çözen kız, her şeyi başarır. Ben biliyorum.",
  "Mola verdiğinde bir çay iç, hak ettin. ☕💜",
  "Unutma: yavaş ilerlemek de ilerlemektir.",
  "Senin aklına da kalbine de hayranım.",
  "Bu ekranı gördüysen, sana bir sarılma borcum var. 🤗",
];

/** Rastgele bir not seçer */
export function pickLoveNote(): string {
  return LOVE_NOTES[Math.floor(Math.random() * LOVE_NOTES.length)];
}
