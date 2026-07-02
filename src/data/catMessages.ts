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
  "Bu soruyu tekrar kutuna koydum, sonra yine bakarız. 📝",
  "Üzülme! Her yanlış, bir doğrunun provasıdır miyav. 🌸",
];

export const LEVEL_UP_MESSAGES = [
  "MİYAV! Seviye atladın! 🎊",
  "Yeni seviye! Pamuk seninle gurur duyuyor! 👑",
  "Level up! KPSS boss fight yaklaşıyor, hazır ol miyav! ⚔️",
];

/** Çabayı kutlayan mesajlar — doğru/yanlış fark etmeksizin gösterilir */
export const EFFORT_MESSAGES = [
  "Doğru ya da yanlış... asıl önemlisi denemen. Bravo miyav! 🐾",
  "Bak yine oturmuş çalışıyorsun. Bu bile büyük başarı! 💜",
  "Emeğin çok kıymetli, bunu bil yeter. 🌷",
  "Bugün de vazgeçmedin. Pamuk bunu gördü ve not aldı. 📝😸",
  "Yorulduysan mola ver, ben buradayım miyav. ☕",
];

/** Canlar bitince Pamuk can yeniler — ceza yok! */
export const REFILL_MESSAGES = [
  "Canlar bitti ama pes yok! Pamuk sana kendi canlarını veriyor. 💗💗💗",
  "Miyav! Al benim kalplerimi, sen devam et. Öğrenmek cezasız olur! 💜",
  "Kalpler tazelendi! Yanlışlar sadece antrenman, unutma. 🐾",
];

/** Ders bitince */
export const LESSON_DONE_MESSAGES = [
  "Dersi bitirdin, miyav! Şimdi öğrendiklerini deneme zamanı! 📚✨",
  "Bilgiler patilerine işlendi! Hadi birkaç soruyla pekiştirelim. 🐾",
  "Bu konu artık senin! Sorular seni bekliyor miyav. 💪",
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
  "Yanlışlar tekrar kutusunda, birlikte halledeceğiz miyav. 📖🐾",
  "Üzülmek yok! Ben yanındayım, tekrar deneyelim mi? 😽",
];

export const HOME_GREETINGS = [
  "Miyav! Bugün ne öğreniyoruz? 📚",
  "Seni görmek çok güzel! Hadi biraz çalışalım! 🌸",
  "Pamuk raporu: motivasyon %100, mama %50. Başlayalım! 😸",
  "Birlikte çalışınca her şey daha kolay, miyav! 💜",
  "KPSS yolculuğunda yanındayım, hep! 🐾",
];

/** Diziden rastgele bir mesaj seçer */
export function pick(messages: string[]): string {
  return messages[Math.floor(Math.random() * messages.length)];
}
