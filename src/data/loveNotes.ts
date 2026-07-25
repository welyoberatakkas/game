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
export const SIGNATURE = "— Seni çok seven kocan 💜";

/** Oyuna ilk girişteki özel ekran (satır satır gösterilir) */
export const INTRO_LOVE: string[] = [
  "Bu oyunu senin için yaptım. 💜",
  "Çünkü sen bir şeye emek verince dünyanın en güzel halini alıyorsun.",
  "Matematikten korkmana hiç gerek yok sıfırdan, birlikte, adım adım gideceğiz.",
  "Yanında ben varım, bir de Leydi. 🐱",
  "Seni seviyorum. İyi ki varsın.",
];

/** Küçük sürpriz notlar — ödül ekranlarında rastgele biri gösterilir */
export const LOVE_NOTES: string[] = [
  "Memur olmaya bir adım daha",
  "Cok tatlısın.",
  "Zorlandığın anlar da yolculuğun parçası. Hep yanındayım.",
  "Seninle gurur duyuyorum",
  "Sana aşığım 💜",
  "Dudaklarını öpecegim günü sabırsızlıkla bekliyrum",
  "Senin aklına da kalbine de hayranım.",
  "Bu ekranı gördüysen, you owe me a bj . 🤗",
];

/** Rastgele bir not seçer */
export function pickLoveNote(): string {
  return LOVE_NOTES[Math.floor(Math.random() * LOVE_NOTES.length)];
}
