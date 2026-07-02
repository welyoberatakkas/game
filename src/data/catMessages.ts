/**
 * 🐱 PAMUK'UN MESAJLARI
 * ---------------------
 * Kedimizin adı Pamuk! Buradaki dizilere yeni mesajlar ekleyerek
 * Pamuk'un repertuvarını istediğin kadar genişletebilirsin.
 */

export const CORRECT_MESSAGES = [
  "Miyav! Doğru bildin! 🎉",
  "Harikasın, devam edelim miyav! ✨",
  "Bu soru seni yenemez! 💪",
  "Pati beşlik! Süper gidiyorsun! 🐾",
  "Miyav miyav! Tam isabet! 🎯",
  "Zekana bayılıyorum! 😻",
  "İşte benim çalışkan insanım! 🌟",
  "Bu hızla KPSS'yi kedi maması gibi yersin! 😸",
];

export const COMBO_MESSAGES = [
  "Komboya bak, miyav! 🔥",
  "Durdurulamıyorsun! Kombo devam! ⚡",
  "Seri harika gidiyor, patiler havada! 🐾🔥",
  "Miyav! Bu seri efsane olacak! 🌈",
];

export const WRONG_MESSAGES = [
  "Yanlış oldu ama üzülme, birlikte öğreniyoruz. 💗",
  "Biraz dikkat, ama bence sen bunu çözersin! 🐾",
  "Sorun değil miyav, açıklamayı birlikte okuyalım. 📖",
  "Ben de bazen mamamı ıskalıyorum, olur öyle! 😽",
  "Bu soruyu deftere yazdım, sonra tekrar bakarız. 📝",
  "Üzülme! Her yanlış, bir doğrunun provasıdır miyav. 🌸",
];

export const LEVEL_UP_MESSAGES = [
  "MİYAV! Seviye atladın! 🎊",
  "Yeni seviye! Pamuk seninle gurur duyuyor! 👑",
  "Level up! KPSS boss fight yaklaşıyor, hazır ol miyav! ⚔️",
];

export const RESULT_GREAT = [
  "İnanılmazdın! Pamuk mest oldu! 😻🏆",
  "Bu performansa pati kondurulur! Muhteşemsin! 🌟",
  "KPSS boss fight yaklaşıyor ve sen hazırsın miyav! ⚔️✨",
];

export const RESULT_GOOD = [
  "Çok iyi gidiyorsun, böyle devam miyav! 💜",
  "Güzel bir çalışmaydı, patilerimle alkışlıyorum! 🐾👏",
  "Her gün biraz daha iyisin, gördüm bunu! 🌷",
];

export const RESULT_OKAY = [
  "Olsun, bugün ısınma turuydu. Yarın daha iyi olacak! 💗",
  "Yanlışlar defterde, birlikte halledeceğiz miyav. 📖🐾",
  "Üzülmek yok! Ben yanındayım, tekrar deneyelim mi? 😽",
];

export const HOME_GREETINGS = [
  "Miyav! Bugün ne çalışıyoruz? 📚",
  "Seni görmek çok güzel! Hadi biraz soru çözelim! 🌸",
  "Pamuk raporu: motivasyon %100, mama %50. Başlayalım! 😸",
  "Birlikte çalışınca her şey daha kolay, miyav! 💜",
  "KPSS yolculuğunda yanındayım, hep! 🐾",
];

export const HEART_LOST_MESSAGES = [
  "Ay, bir can gitti! Ama önemli değil miyav. 💔➡️💗",
  "Canımızı korumalıyız, biraz daha dikkat! 🐾",
];

/** Diziden rastgele bir mesaj seçer */
export function pick(messages: string[]): string {
  return messages[Math.floor(Math.random() * messages.length)];
}
