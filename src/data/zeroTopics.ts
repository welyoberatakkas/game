/**
 * 🌱 SIFIRDAN BAŞLA BÖLÜMÜ
 * ------------------------
 * Hiçbir şey hatırlamadığını varsayarak hazırlanmış 7 temel konu.
 * KPSS konularından ÖNCE bu yol tamamlanır.
 *
 * Yeni soru eklemek için ilgili konunun "questions" dizisine
 * questions.ts dosyasının başındaki şablonu kopyalayabilirsin.
 * "similar" alanı: yanlış cevapta gösterilen minik benzer örnek.
 * "trap" alanı: o soruda en sık yapılan hatanın açıklaması.
 */

import type { Topic } from "./questions";

export const ZERO_TOPICS: Topic[] = [
  // ────────────────────────────────────────────────
  // Z1) SAYILARI TANIYALIM
  // ────────────────────────────────────────────────
  {
    id: "z-sayilar",
    name: "Sayıları Tanıyalım",
    emoji: "🌱",
    color: "from-green-200 to-emerald-100",
    questions: [
      {
        id: "z-sayilar-1",
        text: "Aşağıdakilerden hangisi bir doğal sayıdır?",
        choices: ["−3", "1/2", "7", "2,5"],
        answerIndex: 2,
        explanation:
          "Doğal sayılar saymak için kullandığımız sayılardır: 0, 1, 2, 3, 4... Ne eksi işaret olur ne kesir ne de virgül. −3 negatif, 1/2 kesir, 2,5 ondalıklı — sadece 7 doğal sayıdır.",
        similar: "Benzer: 0, 4 ve 12 doğal sayıdır; −4 ve 3/5 değildir.",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-2",
        text: "5'ten sonra gelen doğal sayı kaçtır?",
        choices: ["4", "6", "7", "10"],
        answerIndex: 1,
        explanation:
          "Doğal sayılar birer birer artarak sıralanır: 4, 5, 6, 7... 5'ten sonra gelen sayı 5 + 1 = 6'dır. 'Sonra gelen' = 1 ekle, 'önce gelen' = 1 çıkar.",
        similar: "Benzer: 9'dan sonra gelen doğal sayı 10'dur.",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-3",
        text: "Aşağıdakilerden hangisi çift sayıdır?",
        choices: ["3", "7", "9", "12"],
        answerIndex: 3,
        explanation:
          "Çift sayılar 2'ye tam bölünen sayılardır ve son rakamı 0, 2, 4, 6 veya 8 olur. 12'nin son rakamı 2 olduğu için çifttir. 3, 7 ve 9 tektir.",
        similar: "Benzer: 26 çifttir (son rakam 6), 31 tektir (son rakam 1).",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-4",
        text: "Aşağıdakilerden hangisi tek sayıdır?",
        choices: ["4", "10", "15", "22"],
        answerIndex: 2,
        explanation:
          "Tek sayıların son rakamı 1, 3, 5, 7 veya 9 olur. 15'in son rakamı 5 olduğu için tektir. Sadece SON rakama bakmak yeterlidir; sayının büyüklüğü önemli değildir.",
        similar: "Benzer: 47 tektir çünkü son rakamı 7'dir.",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-5",
        text: "23 sayısında 2 rakamı hangi basamaktadır?",
        choices: ["Birler", "Onlar", "Yüzler", "Binler"],
        answerIndex: 1,
        explanation:
          "Basamakları sağdan sola sayarız: en sağdaki birler, onun solu onlar basamağıdır. 23'te 3 birler basamağında, 2 onlar basamağındadır. Yani 23 = 2 tane on + 3 tane bir.",
        similar: "Benzer: 58 sayısında 5 onlar, 8 birler basamağındadır.",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-6",
        text: "En küçük doğal sayı kaçtır?",
        choices: ["0", "1", "−1", "10"],
        answerIndex: 0,
        explanation:
          "Doğal sayılar 0'dan başlar: 0, 1, 2, 3... Yani en küçük doğal sayı 0'dır. (−1 doğal sayı değildir çünkü doğal sayılarda eksi yoktur.)",
        trap: "1 diyenler 'sayma sayıları' ile karıştırıyor; sayma sayıları 1'den, doğal sayılar 0'dan başlar.",
        similar: "Benzer: en küçük sayma sayısı ise 1'dir.",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-7",
        text: "Sayı doğrusunda 4 ile 6'nın tam ortasında hangi sayı vardır?",
        choices: ["3", "5", "7", "10"],
        answerIndex: 1,
        explanation:
          "İki sayının tam ortasındaki sayıyı bulmak için toplayıp 2'ye böleriz: (4 + 6) / 2 = 10 / 2 = 5. Sayı doğrusunda da görebilirsin: 4 → 5 → 6, ortada 5 var.",
        similar: "Benzer: 10 ile 20'nin ortası (10+20)/2 = 15'tir.",
        difficulty: "easy",
      },
      {
        id: "z-sayilar-8",
        text: "0, 1, 5, 9 rakamlarından ikisi kullanılarak yazılabilecek, rakamları farklı en büyük iki basamaklı sayı kaçtır?",
        choices: ["91", "95", "90", "59"],
        answerIndex: 1,
        explanation:
          "En büyük sayı için en büyük rakamı en değerli basamağa (onlar) koyarız: 9. Sonra kalan rakamların en büyüğünü birler basamağına: 5. Sonuç: 95.",
        similar: "Benzer: 2, 7, 4 rakamlarıyla en büyük iki basamaklı sayı 74'tür.",
        difficulty: "medium",
      },
      {
        id: "z-sayilar-9",
        text: "47 sayısında 4 rakamının basamak değeri kaçtır?",
        choices: ["4", "40", "47", "400"],
        answerIndex: 1,
        explanation:
          "4, onlar basamağında olduğu için değeri 4 × 10 = 40'tır. Basamak değeri = rakam × basamağın değeri. 47 = 40 + 7 diye açılır.",
        trap: "Sadece '4' diyenler sayı değeri ile basamak değerini karıştırıyor; sayı değeri 4, basamak değeri 40'tır.",
        similar: "Benzer: 82'de 8'in basamak değeri 80'dir.",
        difficulty: "medium",
      },
      {
        id: "z-sayilar-10",
        text: "Ardışık iki doğal sayının toplamı 15 ise küçük olan sayı kaçtır?",
        choices: ["6", "7", "8", "9"],
        answerIndex: 1,
        explanation:
          "Ardışık sayılar peş peşe gelen sayılardır: n ve n + 1. Toplamları: n + n + 1 = 2n + 1 = 15, buradan 2n = 14 ve n = 7. Kontrol: 7 + 8 = 15 ✓",
        similar: "Benzer: toplamı 11 olan ardışık sayılar 5 ve 6'dır.",
        difficulty: "medium",
      },
      {
        id: "z-sayilar-11",
        text: "İki basamaklı en küçük tek sayı kaçtır?",
        choices: ["10", "11", "13", "21"],
        answerIndex: 1,
        explanation:
          "İki basamaklı sayılar 10'dan başlar. 10 çifttir (son rakam 0), bir sonraki sayı olan 11 tektir. Yani cevap 11.",
        similar: "Benzer: iki basamaklı en küçük çift sayı 10'dur.",
        difficulty: "medium",
      },
      {
        id: "z-sayilar-12",
        text: "8, 3 ve 5 rakamlarının her biri bir kez kullanılarak yazılabilecek en küçük üç basamaklı sayı kaçtır?",
        choices: ["358", "385", "538", "835"],
        answerIndex: 0,
        explanation:
          "En küçük sayı için en küçük rakamı en değerli basamağa koyarız: yüzlere 3, sonra onlara 5, birlere 8. Sonuç: 358. (En büyük istenseydi tersini yapardık: 853.)",
        similar: "Benzer: 9, 1, 4 ile en küçük üç basamaklı sayı 149'dur.",
        difficulty: "medium",
      },
      {
        id: "z-sayilar-13",
        text: "Rakamları toplamı 10 olan iki basamaklı kaç sayı vardır?",
        choices: ["8", "9", "10", "11"],
        answerIndex: 1,
        explanation:
          "Tek tek yazalım: 19, 28, 37, 46, 55, 64, 73, 82, 91. Sayalım: 9 tane. Bu tip sorularda düzenli liste yapmak en güvenli yoldur — onlar basamağını 1'den 9'a artırarak gittik.",
        similar: "Benzer: rakamları toplamı 3 olan iki basamaklılar: 12, 21, 30 → 3 tane.",
        difficulty: "hard",
      },
      {
        id: "z-sayilar-14",
        text: "Üç basamaklı 5A2 sayısı 570'ten büyük olduğuna göre A en az kaç olabilir?",
        choices: ["6", "7", "8", "9"],
        answerIndex: 1,
        explanation:
          "5A2 > 570 olmalı. A = 6 dersek 562 olur, bu 570'ten küçük ✗. A = 7 dersek 572 olur, bu 570'ten büyük ✓. Demek ki A en az 7 olabilir.",
        similar: "Benzer: 3B1 > 341 için B en az 5 olmalıdır (351 > 341).",
        difficulty: "hard",
      },
      {
        id: "z-sayilar-15",
        text: "İki basamaklı bir sayının rakamları toplamı 5, rakamları çarpımı 6'dır. Bu sayı aşağıdakilerden hangisi olabilir?",
        choices: ["15", "23", "41", "50"],
        answerIndex: 1,
        explanation:
          "Toplamı 5, çarpımı 6 olan iki rakam arayalım: 2 ve 3 (2 + 3 = 5 ✓, 2 × 3 = 6 ✓). Bu rakamlarla 23 veya 32 yazılır; şıklarda 23 var. Diğer şıkları kontrol et: 15 → çarpım 5 ✗, 41 → çarpım 4 ✗, 50 → çarpım 0 ✗.",
        similar: "Benzer: toplamı 7, çarpımı 12 olan rakamlar 3 ve 4'tür → 34 veya 43.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Z2) DÖRT İŞLEM
  // ────────────────────────────────────────────────
  {
    id: "z-islemler",
    name: "Dört İşlem",
    emoji: "➕",
    color: "from-sky-200 to-blue-100",
    questions: [
      {
        id: "z-islemler-1",
        text: "27 + 15 işleminin sonucu kaçtır?",
        choices: ["32", "40", "42", "45"],
        answerIndex: 2,
        explanation:
          "Toplarken önce birler: 7 + 5 = 12, yani 2 yaz 1 elde. Sonra onlar: 2 + 1 + 1(elde) = 4. Sonuç: 42. İstersen kolay yoldan: 27 + 15 = 27 + 10 + 5 = 37 + 5 = 42.",
        similar: "Benzer: 38 + 16 = 38 + 10 + 6 = 54.",
        difficulty: "easy",
      },
      {
        id: "z-islemler-2",
        text: "63 − 28 işleminin sonucu kaçtır?",
        choices: ["35", "36", "41", "45"],
        answerIndex: 0,
        explanation:
          "Kolay yol: 28'i önce 30'a tamamla (+2), sonra 63 − 30 = 33, fazladan çıkardığımız 2'yi geri ekle: 33 + 2 = 35. Kontrol: 35 + 28 = 63 ✓",
        similar: "Benzer: 52 − 19 → 52 − 20 + 1 = 33.",
        difficulty: "easy",
      },
      {
        id: "z-islemler-3",
        text: "7 × 8 işleminin sonucu kaçtır?",
        choices: ["48", "54", "56", "63"],
        answerIndex: 2,
        explanation:
          "7 × 8 = 56. Ezberde zorlanırsan: 7 × 8 = 7 × 4 × 2 = 28 × 2 = 56. Çarpım tablosunda en çok karıştırılan işlemlerden biridir, tekrar etmekte fayda var!",
        similar: "Benzer: 6 × 8 = 48, 8 × 8 = 64.",
        difficulty: "easy",
      },
      {
        id: "z-islemler-4",
        text: "72 ÷ 9 işleminin sonucu kaçtır?",
        choices: ["6", "7", "8", "9"],
        answerIndex: 2,
        explanation:
          "Bölme, çarpmanın tersidir: '9 kere kaç 72 eder?' diye sor. 9 × 8 = 72 olduğundan 72 ÷ 9 = 8.",
        similar: "Benzer: 45 ÷ 9 = 5 çünkü 9 × 5 = 45.",
        difficulty: "easy",
      },
      {
        id: "z-islemler-5",
        text: "3 × 4 + 2 işleminin sonucu kaçtır?",
        choices: ["14", "18", "20", "24"],
        answerIndex: 0,
        explanation:
          "İşlem önceliği: önce çarpma ve bölme, sonra toplama ve çıkarma yapılır. Önce 3 × 4 = 12, sonra 12 + 2 = 14.",
        trap: "18 diyenler önce 4 + 2 = 6 yapıp 3 ile çarpıyor. Parantez yoksa önce çarpma yapılır!",
        similar: "Benzer: 2 × 5 + 3 = 10 + 3 = 13.",
        difficulty: "easy",
      },
      {
        id: "z-islemler-6",
        text: "20 − 2 × 5 işleminin sonucu kaçtır?",
        choices: ["90", "10", "18", "0"],
        answerIndex: 1,
        explanation:
          "Önce çarpma: 2 × 5 = 10. Sonra çıkarma: 20 − 10 = 10.",
        trap: "90 diyenler önce 20 − 2 = 18 yapıp 5 ile çarpıyor. Çarpma her zaman çıkarmadan önce gelir!",
        similar: "Benzer: 30 − 3 × 4 = 30 − 12 = 18.",
        difficulty: "easy",
      },
      {
        id: "z-islemler-7",
        text: "(8 + 4) ÷ 3 işleminin sonucu kaçtır?",
        choices: ["4", "6", "9", "12"],
        answerIndex: 0,
        explanation:
          "Parantez her şeyden önce gelir: 8 + 4 = 12. Sonra bölme: 12 ÷ 3 = 4. Sıralama: 1) parantez, 2) çarpma/bölme, 3) toplama/çıkarma.",
        similar: "Benzer: (10 + 5) ÷ 5 = 15 ÷ 5 = 3.",
        difficulty: "medium",
      },
      {
        id: "z-islemler-8",
        text: "5 × (6 − 2) işleminin sonucu kaçtır?",
        choices: ["18", "20", "28", "30"],
        answerIndex: 1,
        explanation: "Önce parantez: 6 − 2 = 4. Sonra çarpma: 5 × 4 = 20.",
        trap: "28 diyenler 5 × 6 − 2 = 28 hesaplıyor; ama parantez varsa önce parantezin içi biter.",
        similar: "Benzer: 3 × (7 − 3) = 3 × 4 = 12.",
        difficulty: "medium",
      },
      {
        id: "z-islemler-9",
        text: "48 ÷ 6 + 3 × 2 işleminin sonucu kaçtır?",
        choices: ["11", "14", "19", "22"],
        answerIndex: 1,
        explanation:
          "Önce bölme ve çarpmaları yap: 48 ÷ 6 = 8 ve 3 × 2 = 6. Sonra topla: 8 + 6 = 14.",
        similar: "Benzer: 20 ÷ 4 + 2 × 3 = 5 + 6 = 11.",
        difficulty: "medium",
      },
      {
        id: "z-islemler-10",
        text: "Bir pakette 6 kalem vardır. 7 pakette toplam kaç kalem vardır?",
        choices: ["13", "36", "42", "48"],
        answerIndex: 2,
        explanation:
          "Her pakette aynı sayıda kalem olduğu için çarpma kullanırız: 7 × 6 = 42 kalem. 'Her birinde ... var, toplamda kaç?' sorusu = çarpma.",
        trap: "13 diyenler 7 + 6 topluyor; ama 7 tane 6'lı grup var, toplamak değil çarpmak gerekir.",
        similar: "Benzer: 5 kutuda 4'er çikolata → 5 × 4 = 20 çikolata.",
        difficulty: "medium",
      },
      {
        id: "z-islemler-11",
        text: "96 sayısının yarısının 10 fazlası kaçtır?",
        choices: ["48", "53", "58", "63"],
        answerIndex: 2,
        explanation:
          "Adım adım: yarısı = 96 ÷ 2 = 48. Sonra 10 fazlası = 48 + 10 = 58. Uzun ifadeleri hep küçük adımlara bölerek çöz.",
        similar: "Benzer: 40'ın yarısının 3 fazlası = 20 + 3 = 23.",
        difficulty: "medium",
      },
      {
        id: "z-islemler-12",
        text: "18 + 12 ÷ 6 işleminin sonucu kaçtır?",
        choices: ["5", "20", "24", "30"],
        answerIndex: 1,
        explanation:
          "Önce bölme: 12 ÷ 6 = 2. Sonra toplama: 18 + 2 = 20.",
        trap: "5 diyenler önce 18 + 12 = 30 yapıp 6'ya bölüyor. Parantez olmadan önce bölme yapılır!",
        similar: "Benzer: 10 + 8 ÷ 4 = 10 + 2 = 12.",
        difficulty: "medium",
      },
      {
        id: "z-islemler-13",
        text: "2 × (3 + 4 × 2) işleminin sonucu kaçtır?",
        choices: ["20", "22", "26", "28"],
        answerIndex: 1,
        explanation:
          "Parantezin içinde bile önce çarpma: 4 × 2 = 8, sonra 3 + 8 = 11. En son dışarıdaki çarpma: 2 × 11 = 22.",
        trap: "28 diyenler parantez içinde önce 3 + 4 = 7 yapıyor; parantez içinde de çarpma önce gelir.",
        similar: "Benzer: 3 × (2 + 5 × 2) = 3 × 12 = 36.",
        difficulty: "hard",
      },
      {
        id: "z-islemler-14",
        text: "100 − (25 − 5) × 4 işleminin sonucu kaçtır?",
        choices: ["20", "80", "300", "320"],
        answerIndex: 0,
        explanation:
          "Sırayla: parantez 25 − 5 = 20, çarpma 20 × 4 = 80, çıkarma 100 − 80 = 20.",
        trap: "320 diyenler soldan sağa 100 − 20 = 80, 80 × 4 yapıyor; çarpma çıkarmadan önce yapılmalı.",
        similar: "Benzer: 50 − (10 − 4) × 5 = 50 − 30 = 20.",
        difficulty: "hard",
      },
      {
        id: "z-islemler-15",
        text: "Bir çiftlikte 24 tavuk ve tavukların yarısı kadar ördek vardır. Çiftlikte toplam kaç hayvan vardır?",
        choices: ["30", "32", "36", "48"],
        answerIndex: 2,
        explanation:
          "Önce ördek sayısı: 24'ün yarısı = 12 ördek. Sonra toplam: 24 + 12 = 36 hayvan. Problemlerde her cümleyi bir işleme çevir, acele etme.",
        similar: "Benzer: 10 kedi ve yarısı kadar köpek → 10 + 5 = 15 hayvan.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Z3) NEGATİF SAYILAR
  // ────────────────────────────────────────────────
  {
    id: "z-negatif",
    name: "Negatif Sayılar",
    emoji: "🧊",
    color: "from-cyan-200 to-sky-100",
    questions: [
      {
        id: "z-negatif-1",
        text: "−5 ile 3 sayılarından hangisi daha büyüktür?",
        choices: ["−5", "3", "İkisi eşittir", "Bilinemez"],
        answerIndex: 1,
        explanation:
          "Pozitif sayılar her zaman negatif sayılardan büyüktür. Sayı doğrusunda sağa gittikçe sayılar büyür; 3 sıfırın sağında, −5 solundadır. Yani 3 > −5.",
        similar: "Benzer: −100 ile 1 karşılaştırılırsa 1 daha büyüktür.",
        difficulty: "easy",
      },
      {
        id: "z-negatif-2",
        text: "Hava sıcaklığı −2°C iken 3 derece artarsa kaç derece olur?",
        choices: ["−5", "−1", "1", "5"],
        answerIndex: 2,
        explanation:
          "−2'den başlayıp 3 adım sağa (artışa) gidelim: −2 → −1 → 0 → 1. Sonuç 1°C. İşlem olarak: −2 + 3 = 1.",
        similar: "Benzer: −4°C'den 6 derece artış → −4 + 6 = 2°C.",
        difficulty: "easy",
      },
      {
        id: "z-negatif-3",
        text: "(−4) + 6 işleminin sonucu kaçtır?",
        choices: ["−10", "−2", "2", "10"],
        answerIndex: 2,
        explanation:
          "İşaretleri farklı iki sayıyı toplarken büyükten küçüğü çıkarır, büyüğün işaretini koyarız: 6 − 4 = 2, büyük olan 6 pozitif → sonuç +2. Borç benzetmesi: 4 TL borcun var, 6 TL buldun → 2 TL kâr.",
        similar: "Benzer: (−3) + 8 = 5.",
        difficulty: "easy",
      },
      {
        id: "z-negatif-4",
        text: "5 − 8 işleminin sonucu kaçtır?",
        choices: ["3", "−3", "13", "−13"],
        answerIndex: 1,
        explanation:
          "5'ten 8 çıkaramayız gibi görünür ama negatif sayılarla çıkarabiliriz: 5 − 8 = −3. Benzetme: 5 TL'n varken 8 TL harcarsan 3 TL borçlanırsın.",
        similar: "Benzer: 2 − 7 = −5.",
        difficulty: "easy",
      },
      {
        id: "z-negatif-5",
        text: "Sayı doğrusunda −3 sayısı hangi iki sayının arasındadır?",
        choices: ["−4 ile −2", "−2 ile −1", "2 ile 4", "−5 ile −4"],
        answerIndex: 0,
        explanation:
          "Negatif sayılar sıfırdan sola doğru sıralanır: ... −5, −4, −3, −2, −1, 0. Görüldüğü gibi −3, −4 ile −2'nin arasındadır.",
        similar: "Benzer: −7, sayı doğrusunda −8 ile −6 arasındadır.",
        difficulty: "easy",
      },
      {
        id: "z-negatif-6",
        text: "(−3) + (−5) işleminin sonucu kaçtır?",
        choices: ["−8", "−2", "2", "8"],
        answerIndex: 0,
        explanation:
          "Aynı işaretli sayılar toplanırken sayılar toplanır, ortak işaret korunur: 3 + 5 = 8, ikisi de negatif → −8. Benzetme: 3 TL borç + 5 TL borç = 8 TL borç.",
        similar: "Benzer: (−2) + (−6) = −8.",
        difficulty: "medium",
      },
      {
        id: "z-negatif-7",
        text: "(−7) − (−2) işleminin sonucu kaçtır?",
        choices: ["−9", "−5", "5", "9"],
        answerIndex: 1,
        explanation:
          "Eksinin eksisi artıdır: −(−2) = +2. Yani işlem (−7) + 2 olur = −5. Kural: bir negatif sayıyı çıkarmak, onu eklemek demektir.",
        trap: "−9 diyenler işaret çevirmeyi unutup (−7) − 2 hesaplıyor.",
        similar: "Benzer: (−4) − (−3) = −4 + 3 = −1.",
        difficulty: "medium",
      },
      {
        id: "z-negatif-8",
        text: "(−2) × 6 işleminin sonucu kaçtır?",
        choices: ["12", "−12", "8", "−8"],
        answerIndex: 1,
        explanation:
          "Çarpmada işaret kuralı: farklı işaretlerin çarpımı negatiftir. 2 × 6 = 12, işaretler farklı (− ve +) → sonuç −12.",
        similar: "Benzer: (−3) × 4 = −12, 3 × (−5) = −15.",
        difficulty: "medium",
      },
      {
        id: "z-negatif-9",
        text: "(−3) × (−4) işleminin sonucu kaçtır?",
        choices: ["−12", "−7", "7", "12"],
        answerIndex: 3,
        explanation:
          "Aynı işaretli iki sayının çarpımı pozitiftir: eksi × eksi = artı. 3 × 4 = 12 → sonuç +12. Ezber tüyosu: 'düşmanımın düşmanı dostumdur' 😸",
        similar: "Benzer: (−5) × (−2) = 10.",
        difficulty: "medium",
      },
      {
        id: "z-negatif-10",
        text: "−6, −1, 2, −4 sayılarının en küçüğü hangisidir?",
        choices: ["−6", "−1", "2", "−4"],
        answerIndex: 0,
        explanation:
          "Negatif sayılarda sayı 'büyüdükçe' değer küçülür: −6, sıfırdan en uzakta (solda) olduğu için en küçüktür. Sıralama: −6 < −4 < −1 < 2.",
        trap: "−1 diyenler 'rakamı küçük olan küçüktür' diye düşünüyor; negatiflerde tam tersidir.",
        similar: "Benzer: −9 < −3 < 0 < 5.",
        difficulty: "medium",
      },
      {
        id: "z-negatif-11",
        text: "(−12) ÷ 4 işleminin sonucu kaçtır?",
        choices: ["3", "−3", "8", "−8"],
        answerIndex: 1,
        explanation:
          "Bölmede de çarpmadaki işaret kuralları geçerlidir: farklı işaret → negatif sonuç. 12 ÷ 4 = 3, işaretler farklı → −3.",
        similar: "Benzer: (−20) ÷ 5 = −4, (−18) ÷ (−6) = 3.",
        difficulty: "medium",
      },
      {
        id: "z-negatif-12",
        text: "(−2)³ işleminin sonucu kaçtır?",
        choices: ["−8", "8", "−6", "6"],
        answerIndex: 0,
        explanation:
          "(−2)³ = (−2) × (−2) × (−2). Adım adım: (−2) × (−2) = 4 (eksi × eksi = artı), sonra 4 × (−2) = −8. Kural: negatif sayının TEK kuvveti negatif, ÇİFT kuvveti pozitif olur.",
        similar: "Benzer: (−2)² = 4 ama (−2)³ = −8.",
        difficulty: "hard",
      },
      {
        id: "z-negatif-13",
        text: "|−7| + |3| işleminin sonucu kaçtır? (|x| = mutlak değer)",
        choices: ["−10", "−4", "4", "10"],
        answerIndex: 3,
        explanation:
          "Mutlak değer, sayının sıfıra uzaklığıdır ve asla negatif olmaz: |−7| = 7 ve |3| = 3. Toplam: 7 + 3 = 10. Mutlak değer işaretinden çıkan her sayı pozitif (ya da 0) olur.",
        similar: "Benzer: |−5| + |−2| = 5 + 2 = 7.",
        difficulty: "hard",
      },
      {
        id: "z-negatif-14",
        text: "(−1)⁵ × (−1)⁴ işleminin sonucu kaçtır?",
        choices: ["−1", "1", "0", "−2"],
        answerIndex: 0,
        explanation:
          "(−1)⁵: tek kuvvet → −1. (−1)⁴: çift kuvvet → +1. Çarpım: (−1) × 1 = −1. Kural: −1'in tek kuvvetleri −1, çift kuvvetleri +1'dir.",
        similar: "Benzer: (−1)³ × (−1)² = (−1) × 1 = −1.",
        difficulty: "hard",
      },
      {
        id: "z-negatif-15",
        text: "Bir denizaltı deniz seviyesinin 40 metre altındadır (−40 m). 15 metre yükselirse hangi seviyede olur?",
        choices: ["−55 m", "−25 m", "25 m", "55 m"],
        answerIndex: 1,
        explanation:
          "Yükselmek, sayı doğrusunda yukarı (pozitif yöne) gitmektir: −40 + 15 = −25. Denizaltı hâlâ su altında ama artık 25 metre derinlikte.",
        trap: "−55 diyenler yükselmeyi çıkarma sanıyor; yükselmek eklemektir, dalmak çıkarmaktır.",
        similar: "Benzer: −30 m'deki dalgıç 10 m yükselirse −20 m'de olur.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Z4) KESİRLER
  // ────────────────────────────────────────────────
  {
    id: "z-kesirler",
    name: "Kesirler",
    emoji: "🍕",
    color: "from-orange-200 to-amber-100",
    questions: [
      {
        id: "z-kesirler-1",
        text: "Bir pizzanın 8 diliminden 3'ünü yedin. Yediğin kısım hangi kesirle gösterilir?",
        choices: ["8/3", "3/8", "3/5", "5/8"],
        answerIndex: 1,
        explanation:
          "Kesirde alttaki sayı (payda) bütünün kaç parçaya bölündüğünü, üstteki sayı (pay) kaç parça aldığımızı gösterir. 8 dilimden 3'ü = 3/8. Payda = parça sayısı, pay = alınan.",
        trap: "8/3 diyenler pay ile paydayı ters yazıyor; alttaki sayı her zaman bütünün parça sayısıdır.",
        similar: "Benzer: 6 dilim pastadan 1'i → 1/6.",
        difficulty: "easy",
      },
      {
        id: "z-kesirler-2",
        text: "1/2 ile 1/4 kesirlerinden hangisi daha büyüktür?",
        choices: ["1/2", "1/4", "Eşittirler", "Bilinemez"],
        answerIndex: 0,
        explanation:
          "Paylar eşitse paydası KÜÇÜK olan kesir daha büyüktür: pizzayı 2 kişiye bölersen 4 kişiye bölmekten daha büyük dilim alırsın. 1/2 > 1/4.",
        trap: "1/4 diyenler '4, 2'den büyük' diye düşünüyor; ama payda büyüdükçe dilim küçülür!",
        similar: "Benzer: 1/3 > 1/5 (3 kişiye bölünen pasta daha büyük dilim verir).",
        difficulty: "easy",
      },
      {
        id: "z-kesirler-3",
        text: "2/6 kesrinin sadeleştirilmiş hali hangisidir?",
        choices: ["1/2", "1/3", "2/3", "1/6"],
        answerIndex: 1,
        explanation:
          "Sadeleştirme: pay ve paydayı aynı sayıya böleriz. 2 ve 6'nın ikisi de 2'ye bölünür: 2÷2 = 1, 6÷2 = 3. Yani 2/6 = 1/3. Kesrin değeri değişmez, sadece daha sade yazılır.",
        similar: "Benzer: 4/8 = 1/2 (ikisini de 4'e böl).",
        difficulty: "easy",
      },
      {
        id: "z-kesirler-4",
        text: "1/5 + 2/5 işleminin sonucu kaçtır?",
        choices: ["3/10", "3/5", "2/5", "3/25"],
        answerIndex: 1,
        explanation:
          "Paydalar aynıysa sadece paylar toplanır, payda AYNEN kalır: 1 + 2 = 3 → 3/5. Mantığı: 1 dilim + 2 dilim = 3 dilim; dilimlerin boyu (payda) değişmedi.",
        trap: "3/10 diyenler paydaları da topluyor; payda parça boyudur, toplanmaz!",
        similar: "Benzer: 2/7 + 3/7 = 5/7.",
        difficulty: "easy",
      },
      {
        id: "z-kesirler-5",
        text: "Bir bütünün tamamını gösteren kesir aşağıdakilerden hangisidir?",
        choices: ["1/5", "5/5", "5/1", "0/5"],
        answerIndex: 1,
        explanation:
          "Pay = payda ise kesir tam olarak 1 bütüne eşittir: 5/5 = 1. (5 parçaya böldük, 5'ini de aldık → hepsi bizde!) 5/1 ise 5 bütün demektir, 0/5 hiçbir şey almamaktır.",
        similar: "Benzer: 8/8 = 1, 3/3 = 1.",
        difficulty: "easy",
      },
      {
        id: "z-kesirler-6",
        text: "1/2 = ?/8 eşitliğinde soru işareti yerine hangi sayı gelmelidir?",
        choices: ["2", "3", "4", "6"],
        answerIndex: 2,
        explanation:
          "Payda 2'den 8'e çıkmış, yani 4 ile çarpılmış. Kesrin değeri değişmesin diye payı da 4 ile çarparız: 1 × 4 = 4. Yani 1/2 = 4/8. Buna 'genişletme' denir.",
        similar: "Benzer: 1/3 = 2/6 (ikisi de 2 ile çarpıldı).",
        difficulty: "medium",
      },
      {
        id: "z-kesirler-7",
        text: "3/4 − 1/4 işleminin sonucu kaçtır?",
        choices: ["2/4 = 1/2", "2/0", "1/4", "4/4"],
        answerIndex: 0,
        explanation:
          "Paydalar aynı: paylar çıkarılır, payda kalır: 3 − 1 = 2 → 2/4. Sadeleştirince (ikisini de 2'ye böl) 1/2 olur.",
        similar: "Benzer: 5/6 − 2/6 = 3/6 = 1/2.",
        difficulty: "medium",
      },
      {
        id: "z-kesirler-8",
        text: "1/2 + 1/3 işleminin sonucu kaçtır?",
        choices: ["2/5", "1/5", "5/6", "2/6"],
        answerIndex: 2,
        explanation:
          "Paydalar farklıysa önce eşitlenir. 2 ve 3'ün ortak katı 6: 1/2 = 3/6 ve 1/3 = 2/6. Şimdi toplayabiliriz: 3/6 + 2/6 = 5/6.",
        trap: "2/5 diyenler payları ve paydaları ayrı ayrı topluyor; kesir toplamada bu yasak!",
        similar: "Benzer: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.",
        difficulty: "medium",
      },
      {
        id: "z-kesirler-9",
        text: "2/3 × 6 işleminin sonucu kaçtır?",
        choices: ["3", "4", "6", "12"],
        answerIndex: 1,
        explanation:
          "Bir kesri tam sayıyla çarparken pay çarpılır: (2 × 6)/3 = 12/3 = 4. Mantığı: 6'nın 2/3'ü demek — önce 6 ÷ 3 = 2 (üçte biri), sonra 2 × 2 = 4 (üçte ikisi).",
        similar: "Benzer: 3/4 × 8 = 24/4 = 6.",
        difficulty: "medium",
      },
      {
        id: "z-kesirler-10",
        text: "12 sayısının 3/4'ü kaçtır?",
        choices: ["3", "6", "9", "16"],
        answerIndex: 2,
        explanation:
          "'Bir sayının kesri' = çarpma demektir: 12 × 3/4. Önce 12 ÷ 4 = 3 (dörtte biri), sonra 3 × 3 = 9 (dörtte üçü). Yani 12'nin 3/4'ü 9'dur.",
        similar: "Benzer: 20'nin 2/5'i → 20 ÷ 5 = 4, 4 × 2 = 8.",
        difficulty: "medium",
      },
      {
        id: "z-kesirler-11",
        text: "Aşağıdakilerden hangisi bileşik kesirdir?",
        choices: ["2/3", "7/4", "1/9", "3/5"],
        answerIndex: 1,
        explanation:
          "Payı paydasına eşit veya paydasından büyük olan kesre bileşik kesir denir. 7/4'te pay (7) paydadan (4) büyük → bileşik. Bileşik kesir 1 bütünden büyüktür: 7/4 = 1 tam 3/4.",
        similar: "Benzer: 9/5 bileşiktir, 4/9 basittir.",
        difficulty: "medium",
      },
      {
        id: "z-kesirler-12",
        text: "1/2 × 2/5 işleminin sonucu kaçtır?",
        choices: ["3/7", "2/7", "1/5", "3/10"],
        answerIndex: 2,
        explanation:
          "Kesir çarpımında pay payla, payda paydayla çarpılır: (1×2)/(2×5) = 2/10 = 1/5. Kısa yol: çarpmadan önce sadeleştir — üstteki 2 ile alttaki 2 sadeleşir, kalan 1/5.",
        similar: "Benzer: 1/3 × 3/4 = 3/12 = 1/4.",
        difficulty: "hard",
      },
      {
        id: "z-kesirler-13",
        text: "3/4 ÷ 1/2 işleminin sonucu kaçtır?",
        choices: ["3/8", "3/2", "2/3", "1/2"],
        answerIndex: 1,
        explanation:
          "Kesir bölmesi: ikinci kesir TERS ÇEVRİLİR ve çarpılır: 3/4 × 2/1 = 6/4 = 3/2. Mantığı: '3/4'ün içinde kaç tane 1/2 var?' → bir buçuk tane!",
        trap: "3/8 diyenler ters çevirmeden direkt çarpıyor; bölmede ikinci kesir mutlaka ters döner.",
        similar: "Benzer: 1/2 ÷ 1/4 = 1/2 × 4/1 = 2.",
        difficulty: "hard",
      },
      {
        id: "z-kesirler-14",
        text: "30 kişilik bir sınıfın 2/5'i erkektir. Sınıfta kaç kız öğrenci vardır?",
        choices: ["12", "15", "18", "20"],
        answerIndex: 2,
        explanation:
          "Önce erkekler: 30'un 2/5'i → 30 ÷ 5 = 6, 6 × 2 = 12 erkek. Soru KIZLARI soruyor: 30 − 12 = 18 kız. Dikkat: soruyu sonuna kadar oku, hesapladığın her zaman istenen olmayabilir!",
        trap: "12 diyenler erkek sayısında durdu; soru kız sayısını istiyor.",
        similar: "Benzer: 20 kişinin 1/4'ü çocuksa yetişkinler 20 − 5 = 15 kişidir.",
        difficulty: "hard",
      },
      {
        id: "z-kesirler-15",
        text: "1 − 3/8 işleminin sonucu kaçtır?",
        choices: ["3/8", "5/8", "8/3", "1/8"],
        answerIndex: 1,
        explanation:
          "1 bütünü kesre çevirelim: 1 = 8/8. Sonra çıkaralım: 8/8 − 3/8 = 5/8. Mantığı: pastanın 3/8'i yendiyse geriye 5/8'i kalır.",
        similar: "Benzer: 1 − 2/5 = 5/5 − 2/5 = 3/5.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Z5) YÜZDELER
  // ────────────────────────────────────────────────
  {
    id: "z-yuzde",
    name: "Yüzdelere Giriş",
    emoji: "🏷️",
    color: "from-lime-200 to-green-100",
    questions: [
      {
        id: "z-yuzde-1",
        text: "%50 aşağıdaki kesirlerden hangisine eşittir?",
        choices: ["1/5", "1/4", "1/2", "1/50"],
        answerIndex: 2,
        explanation:
          "Yüzde, 100 parçadan kaçını aldığımızı söyler: %50 = 50/100. Sadeleştirince (ikisini de 50'ye böl) 1/2 olur. Yani %50 = yarısı.",
        similar: "Benzer: %25 = 25/100 = 1/4 (çeyrek).",
        difficulty: "easy",
      },
      {
        id: "z-yuzde-2",
        text: "100 TL'nin %10'u kaç TL'dir?",
        choices: ["1", "10", "20", "50"],
        answerIndex: 1,
        explanation:
          "%10 = 10/100 demektir. 100'ün 10/100'ü = 10. Pratik kural: bir sayının %10'unu bulmak için son basamağından bir sıfır at (ya da virgülü bir sola kaydır).",
        similar: "Benzer: 200'ün %10'u 20, 350'nin %10'u 35'tir.",
        difficulty: "easy",
      },
      {
        id: "z-yuzde-3",
        text: "%25 aşağıdakilerden hangisine eşittir?",
        choices: ["1/2", "1/4", "1/25", "2/5"],
        answerIndex: 1,
        explanation:
          "%25 = 25/100. Pay ve paydayı 25'e bölersek 1/4 buluruz. Yani %25, çeyrek demektir. Sık kullanılanları ezberle: %50 = 1/2, %25 = 1/4, %20 = 1/5, %10 = 1/10.",
        similar: "Benzer: %20 = 20/100 = 1/5.",
        difficulty: "easy",
      },
      {
        id: "z-yuzde-4",
        text: "50 sayısının %20'si kaçtır?",
        choices: ["5", "10", "20", "25"],
        answerIndex: 1,
        explanation:
          "Formül: sayı × yüzde / 100 → 50 × 20/100 = 10. Kısa yol: %20 = 1/5 olduğundan 50 ÷ 5 = 10.",
        similar: "Benzer: 30'un %20'si = 30 ÷ 5 = 6.",
        difficulty: "easy",
      },
      {
        id: "z-yuzde-5",
        text: "100 soruluk bir testte 70 soruyu doğru yaptın. Başarı yüzden kaçtır?",
        choices: ["%7", "%30", "%70", "%100"],
        answerIndex: 2,
        explanation:
          "Yüzde zaten '100 üzerinden kaç' demektir. 100 sorudan 70 doğru = 70/100 = %70. Toplam 100 olduğunda yüzdeyi direkt okuyabilirsin!",
        similar: "Benzer: 100 atıştan 85 isabet = %85 başarı.",
        difficulty: "easy",
      },
      {
        id: "z-yuzde-6",
        text: "80 sayısının %25'i kaçtır?",
        choices: ["16", "20", "25", "40"],
        answerIndex: 1,
        explanation:
          "%25 = 1/4 demektir, o yüzden 80 ÷ 4 = 20. Formülle de aynı: 80 × 25/100 = 2000/100 = 20.",
        similar: "Benzer: 60'ın %25'i = 60 ÷ 4 = 15.",
        difficulty: "medium",
      },
      {
        id: "z-yuzde-7",
        text: "200 sayısının %15'i kaçtır?",
        choices: ["15", "20", "30", "45"],
        answerIndex: 2,
        explanation:
          "Parçalara böl: %10'u = 20, %5'i = 10 (yüzde 10'unun yarısı). %15 = %10 + %5 = 20 + 10 = 30. Formülle: 200 × 15/100 = 30.",
        similar: "Benzer: 400'ün %15'i = 40 + 20 = 60.",
        difficulty: "medium",
      },
      {
        id: "z-yuzde-8",
        text: "Bir sayının %10'u 7 ise bu sayı kaçtır?",
        choices: ["17", "63", "70", "77"],
        answerIndex: 2,
        explanation:
          "%10'u 7 ise, tamamı (%100) bunun 10 katıdır: 7 × 10 = 70. Ters yüzde sorularında 'kaç kat' diye düşün: %100 ÷ %10 = 10 kat.",
        similar: "Benzer: %10'u 4 olan sayı 40'tır.",
        difficulty: "medium",
      },
      {
        id: "z-yuzde-9",
        text: "40 TL'lik bir ürüne %25 indirim yapılırsa kaç TL öderiz?",
        choices: ["10", "25", "30", "35"],
        answerIndex: 2,
        explanation:
          "İndirim miktarı: 40'ın %25'i = 40 ÷ 4 = 10 TL. Ödenecek: 40 − 10 = 30 TL. Dikkat: soru indirim miktarını değil, ÖDENEN parayı soruyor.",
        trap: "10 diyenler indirim miktarında duruyor; ödenen fiyat için indirimden sonra kalanı bulmalıyız.",
        similar: "Benzer: 60 TL'ye %50 indirim → 60 − 30 = 30 TL ödenir.",
        difficulty: "medium",
      },
      {
        id: "z-yuzde-10",
        text: "Bir sınıfın %75'i sınavı geçti. Geçemeyenler yüzde kaçtır?",
        choices: ["%15", "%20", "%25", "%35"],
        answerIndex: 2,
        explanation:
          "Bütün her zaman %100'dür. Geçenler %75 ise geçemeyenler: 100 − 75 = %25. 'Kalan yüzde' sorularında hep 100'den çıkar.",
        similar: "Benzer: %60'ı kız olan sınıfın %40'ı erkektir.",
        difficulty: "medium",
      },
      {
        id: "z-yuzde-11",
        text: "0,3 sayısı yüzde olarak nasıl yazılır?",
        choices: ["%3", "%30", "%0,3", "%300"],
        answerIndex: 1,
        explanation:
          "Ondalık sayıyı yüzdeye çevirmek için 100 ile çarparız: 0,3 × 100 = 30 → %30. (0,3 = 3/10 = 30/100 diye de görebilirsin.)",
        trap: "%3 diyenler virgülü tek basamak kaydırıyor; 100 ile çarpmak virgülü İKİ basamak sağa kaydırır.",
        similar: "Benzer: 0,45 = %45, 0,07 = %7.",
        difficulty: "medium",
      },
      {
        id: "z-yuzde-12",
        text: "120'nin %30'u ile 90'ın %40'ının toplamı kaçtır?",
        choices: ["60", "66", "72", "78"],
        answerIndex: 2,
        explanation:
          "Tek tek hesapla: 120 × 30/100 = 36 ve 90 × 40/100 = 36. Toplam: 36 + 36 = 72. Uzun soruları parçalara ayır, her parçayı ayrı bitir.",
        similar: "Benzer: 50'nin %20'si + 30'un %10'u = 10 + 3 = 13.",
        difficulty: "hard",
      },
      {
        id: "z-yuzde-13",
        text: "Bir ürünün fiyatı 50 TL'den 60 TL'ye çıkmıştır. Artış yüzde kaçtır?",
        choices: ["%10", "%16", "%20", "%25"],
        answerIndex: 2,
        explanation:
          "Artış miktarı: 60 − 50 = 10 TL. Yüzde artış, İLK fiyata bölünür: 10/50 = 0,20 = %20.",
        trap: "%16 diyenler 10'u yeni fiyat 60'a bölüyor; artış yüzdesi her zaman başlangıç değerine bölünür.",
        similar: "Benzer: 20 TL'den 25 TL'ye artış → 5/20 = %25.",
        difficulty: "hard",
      },
      {
        id: "z-yuzde-14",
        text: "%20'si 16 olan sayının %50'si kaçtır?",
        choices: ["32", "40", "48", "80"],
        answerIndex: 1,
        explanation:
          "İki adım: 1) %20'si 16 ise tamamı 16 × 5 = 80 (çünkü %100 = 5 × %20). 2) 80'in %50'si = yarısı = 40.",
        similar: "Benzer: %25'i 6 olan sayı 24'tür; %50'si 12 olur.",
        difficulty: "hard",
      },
      {
        id: "z-yuzde-15",
        text: "Bir sınıftaki öğrencilerin %60'ı kızdır. Sınıfta 12 erkek olduğuna göre sınıf kaç kişidir?",
        choices: ["20", "24", "30", "36"],
        answerIndex: 2,
        explanation:
          "Kızlar %60 ise erkekler %40'tır. %40'ı 12 kişi olan sınıf: %10'u 3 kişi (12 ÷ 4), tamamı %100 = 3 × 10 = 30 kişi. Kontrol: 30'un %60'ı 18 kız + 12 erkek = 30 ✓",
        similar: "Benzer: %25'i 5 olan grup 20 kişidir.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Z6) DENKLEME GİRİŞ
  // ────────────────────────────────────────────────
  {
    id: "z-denklem",
    name: "Denkleme Giriş",
    emoji: "🎈",
    color: "from-violet-200 to-purple-100",
    questions: [
      {
        id: "z-denklem-1",
        text: "x + 3 = 8 denkleminde x kaçtır?",
        choices: ["3", "5", "8", "11"],
        answerIndex: 1,
        explanation:
          "Soru aslında şu: 'Hangi sayıya 3 eklersek 8 olur?' 8 − 3 = 5. Kural: karşı tarafa geçen sayı işaret değiştirir: x = 8 − 3 = 5.",
        similar: "Benzer: x + 2 = 9 → x = 7.",
        difficulty: "easy",
      },
      {
        id: "z-denklem-2",
        text: "x − 2 = 6 denkleminde x kaçtır?",
        choices: ["3", "4", "8", "12"],
        answerIndex: 2,
        explanation:
          "'Hangi sayıdan 2 çıkarsak 6 kalır?' → 8. İşlemle: −2 karşıya +2 olarak geçer: x = 6 + 2 = 8. Kontrol: 8 − 2 = 6 ✓",
        similar: "Benzer: x − 5 = 10 → x = 15.",
        difficulty: "easy",
      },
      {
        id: "z-denklem-3",
        text: "2x = 10 denkleminde x kaçtır?",
        choices: ["5", "8", "12", "20"],
        answerIndex: 0,
        explanation:
          "2x demek 2 × x demektir. 'Hangi sayının 2 katı 10?' → 10 ÷ 2 = 5. Kural: çarpan karşıya bölen olarak geçer.",
        trap: "20 diyenler 10'u 2 ile çarpıyor; katı verilen sayıyı bulmak için BÖLMEK gerekir.",
        similar: "Benzer: 3x = 12 → x = 4.",
        difficulty: "easy",
      },
      {
        id: "z-denklem-4",
        text: "x/2 = 4 denkleminde x kaçtır?",
        choices: ["2", "4", "6", "8"],
        answerIndex: 3,
        explanation:
          "'Hangi sayının yarısı 4?' → 8. Kural: bölen karşıya çarpan olarak geçer: x = 4 × 2 = 8.",
        similar: "Benzer: x/3 = 5 → x = 15.",
        difficulty: "easy",
      },
      {
        id: "z-denklem-5",
        text: "☐ + 7 = 12 işleminde kutuya hangi sayı gelmelidir?",
        choices: ["4", "5", "7", "19"],
        answerIndex: 1,
        explanation:
          "Denklem aslında kutulu sorulardır! ☐ = 12 − 7 = 5. İlkokuldaki kutu neyse, x de o — sadece adı değişti. 😸",
        similar: "Benzer: ☐ + 4 = 10 → ☐ = 6.",
        difficulty: "easy",
      },
      {
        id: "z-denklem-6",
        text: "2x + 1 = 9 denkleminde x kaçtır?",
        choices: ["3", "4", "5", "8"],
        answerIndex: 1,
        explanation:
          "İki adım: önce +1'i karşıya at: 2x = 9 − 1 = 8. Sonra 2'ye böl: x = 4. Sıra hep aynı: önce toplama/çıkarma halledilir, sonra çarpan.",
        similar: "Benzer: 3x + 2 = 14 → 3x = 12 → x = 4.",
        difficulty: "medium",
      },
      {
        id: "z-denklem-7",
        text: "3x − 2 = 7 denkleminde x kaçtır?",
        choices: ["2", "3", "4", "5"],
        answerIndex: 1,
        explanation:
          "−2 karşıya +2 geçer: 3x = 7 + 2 = 9. Sonra 3'e böl: x = 3. Kontrol: 3 × 3 − 2 = 7 ✓",
        similar: "Benzer: 2x − 5 = 9 → 2x = 14 → x = 7.",
        difficulty: "medium",
      },
      {
        id: "z-denklem-8",
        text: "x + x + 4 = 10 denkleminde x kaçtır?",
        choices: ["2", "3", "4", "6"],
        answerIndex: 1,
        explanation:
          "Önce benzer terimleri birleştir: x + x = 2x. Denklem: 2x + 4 = 10 → 2x = 6 → x = 3. Aynı harfler toplanabilir, tıpkı 1 elma + 1 elma = 2 elma gibi.",
        similar: "Benzer: x + x = 14 → 2x = 14 → x = 7.",
        difficulty: "medium",
      },
      {
        id: "z-denklem-9",
        text: "5 + x = 2x denkleminde x kaçtır?",
        choices: ["3", "4", "5", "10"],
        answerIndex: 2,
        explanation:
          "x'leri bir tarafa toplayalım: soldaki x'i sağa geçir (işaret değişir): 5 = 2x − x = x. Yani x = 5. Kontrol: 5 + 5 = 10 = 2 × 5 ✓",
        similar: "Benzer: 3 + x = 2x → x = 3.",
        difficulty: "medium",
      },
      {
        id: "z-denklem-10",
        text: "4x = 2x + 6 denkleminde x kaçtır?",
        choices: ["2", "3", "4", "6"],
        answerIndex: 1,
        explanation:
          "2x'i sola geçir: 4x − 2x = 6 → 2x = 6 → x = 3. x'ler sola, sayılar sağa — düzenli olursan denklemler kolaylaşır.",
        similar: "Benzer: 5x = 3x + 8 → 2x = 8 → x = 4.",
        difficulty: "medium",
      },
      {
        id: "z-denklem-11",
        text: "x/3 = 6 denkleminde x kaçtır?",
        choices: ["2", "9", "18", "24"],
        answerIndex: 2,
        explanation:
          "Bölen 3, karşıya çarpan olarak geçer: x = 6 × 3 = 18. Kontrol: 18 ÷ 3 = 6 ✓",
        trap: "2 diyenler 6'yı 3'e bölüyor; x zaten bölünmüş haliyle 6, o yüzden geri çarpmak gerekir.",
        similar: "Benzer: x/4 = 3 → x = 12.",
        difficulty: "medium",
      },
      {
        id: "z-denklem-12",
        text: "2(x + 1) = 8 denkleminde x kaçtır?",
        choices: ["3", "4", "5", "7"],
        answerIndex: 0,
        explanation:
          "İki yol var. Kolayı: iki tarafı 2'ye böl → x + 1 = 4 → x = 3. Ya da parantezi dağıt: 2x + 2 = 8 → 2x = 6 → x = 3.",
        similar: "Benzer: 3(x − 1) = 6 → x − 1 = 2 → x = 3.",
        difficulty: "hard",
      },
      {
        id: "z-denklem-13",
        text: "3x + 2 = x + 10 denkleminde x kaçtır?",
        choices: ["2", "3", "4", "6"],
        answerIndex: 2,
        explanation:
          "x'ler sola, sayılar sağa: 3x − x = 10 − 2 → 2x = 8 → x = 4. Kontrol: sol 3·4+2 = 14, sağ 4+10 = 14 ✓",
        similar: "Benzer: 4x + 1 = x + 7 → 3x = 6 → x = 2.",
        difficulty: "hard",
      },
      {
        id: "z-denklem-14",
        text: "Bir sayının 2 katının 3 fazlası 11'dir. Bu sayı kaçtır?",
        choices: ["3", "4", "5", "7"],
        answerIndex: 1,
        explanation:
          "Cümleyi denkleme çevirelim: sayı = x, '2 katı' = 2x, '3 fazlası' = 2x + 3. Denklem: 2x + 3 = 11 → 2x = 8 → x = 4. Sözel ifadeyi matematiğe çevirme alışkanlığı problemlerin anahtarıdır!",
        similar: "Benzer: 'bir sayının 3 katının 1 eksiği 8' → 3x − 1 = 8 → x = 3.",
        difficulty: "hard",
      },
      {
        id: "z-denklem-15",
        text: "x + 5 = 3x − 1 denkleminde x kaçtır?",
        choices: ["2", "3", "4", "6"],
        answerIndex: 1,
        explanation:
          "x'leri sağda toplayalım (katsayısı büyük tarafta toplamak eksiden kurtarır): 5 + 1 = 3x − x → 6 = 2x → x = 3. Kontrol: 3 + 5 = 8 ve 3·3 − 1 = 8 ✓",
        similar: "Benzer: x + 4 = 2x + 1 → x = 3.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Z7) PROBLEM ÇÖZMEYE GİRİŞ
  // ────────────────────────────────────────────────
  {
    id: "z-problem",
    name: "Problem Çözmeye Giriş",
    emoji: "🗝️",
    color: "from-rose-200 to-pink-100",
    questions: [
      {
        id: "z-problem-1",
        text: "Elif'in 5 kalemi vardı, 3 kalem daha aldı. Elif'in kaç kalemi oldu?",
        choices: ["2", "7", "8", "15"],
        answerIndex: 2,
        explanation:
          "'Daha aldı' = ekleme demektir: 5 + 3 = 8 kalem. Problem çözmenin ilk adımı: hangi işlemi yapacağını anahtar kelimelerden çıkarmak ('aldı, eklendi, arttı' → toplama).",
        similar: "Benzer: 4 defterim vardı, 2 daha aldım → 6 defter.",
        difficulty: "easy",
      },
      {
        id: "z-problem-2",
        text: "Bir kutuda 12 çikolata vardı, 4 tanesini yedik. Kutuda kaç çikolata kaldı?",
        choices: ["8", "9", "16", "3"],
        answerIndex: 0,
        explanation:
          "'Yedik, azaldı, gitti' → çıkarma: 12 − 4 = 8 çikolata kaldı.",
        similar: "Benzer: 10 balondan 3'ü patladı → 7 balon kaldı.",
        difficulty: "easy",
      },
      {
        id: "z-problem-3",
        text: "3 arkadaşın her biri 2 simit aldı. Toplam kaç simit alındı?",
        choices: ["5", "6", "8", "9"],
        answerIndex: 1,
        explanation:
          "'Her biri' kelimesini görünce çarpmayı düşün: 3 kişi × 2 simit = 6 simit.",
        similar: "Benzer: 4 çocuğun her birinde 3 bilye → 12 bilye.",
        difficulty: "easy",
      },
      {
        id: "z-problem-4",
        text: "20 TL'n vardı, 8 TL harcadın. Kaç TL'n kaldı?",
        choices: ["8", "12", "18", "28"],
        answerIndex: 1,
        explanation: "'Harcadın' → çıkarma: 20 − 8 = 12 TL kaldı.",
        similar: "Benzer: 50 TL'den 15 TL harcanırsa 35 TL kalır.",
        difficulty: "easy",
      },
      {
        id: "z-problem-5",
        text: "Bir haftada 7 gün vardır. 3 haftada kaç gün vardır?",
        choices: ["10", "14", "21", "28"],
        answerIndex: 2,
        explanation: "3 tane 7'li grup: 3 × 7 = 21 gün.",
        similar: "Benzer: 2 haftada 14 gün, 4 haftada 28 gün vardır.",
        difficulty: "easy",
      },
      {
        id: "z-problem-6",
        text: "Bir sinema bileti 15 TL'dir. 4 bilet kaç TL tutar?",
        choices: ["19", "45", "60", "75"],
        answerIndex: 2,
        explanation:
          "4 bilet × 15 TL = 60 TL. Zorlanırsan parçala: 4 × 10 = 40 ve 4 × 5 = 20, toplam 60.",
        similar: "Benzer: tanesi 12 TL'den 3 tost → 36 TL.",
        difficulty: "medium",
      },
      {
        id: "z-problem-7",
        text: "36 şeker, 4 çocuğa eşit olarak paylaştırılırsa her çocuğa kaç şeker düşer?",
        choices: ["8", "9", "12", "32"],
        answerIndex: 1,
        explanation:
          "'Eşit paylaştırma' → bölme: 36 ÷ 4 = 9 şeker. Kontrol: 4 çocuk × 9 şeker = 36 ✓",
        similar: "Benzer: 24 bilye 3 kişiye → kişi başı 8 bilye.",
        difficulty: "medium",
      },
      {
        id: "z-problem-8",
        text: "Ayşe her gün 3 sayfa kitap okuyor. 8 günde kaç sayfa okur?",
        choices: ["11", "21", "24", "27"],
        answerIndex: 2,
        explanation: "'Her gün 3 sayfa, 8 gün' → 8 × 3 = 24 sayfa.",
        similar: "Benzer: günde 5 soru çözen biri 6 günde 30 soru çözer.",
        difficulty: "medium",
      },
      {
        id: "z-problem-9",
        text: "Bir otoparkta 15 araba vardı. 6 araba çıktı, 9 araba girdi. Otoparkta kaç araba oldu?",
        choices: ["12", "18", "21", "30"],
        answerIndex: 1,
        explanation:
          "Sırayla ilerle: 15 − 6 = 9 (çıkanlar gitti), sonra 9 + 9 = 18 (girenler geldi). Uzun problemlerde her cümleyi tek tek işle, hepsini kafanda tutmaya çalışma.",
        similar: "Benzer: 20 kuş, 5'i uçtu, 3'ü kondu → 20 − 5 + 3 = 18.",
        difficulty: "medium",
      },
      {
        id: "z-problem-10",
        text: "Ali 9 yaşındadır. Kardeşi ondan 4 yaş küçüktür. İkisinin yaşları toplamı kaçtır?",
        choices: ["13", "14", "18", "22"],
        answerIndex: 1,
        explanation:
          "Önce kardeşin yaşı: 9 − 4 = 5. Sonra toplam: 9 + 5 = 14. İki adımlı problem: önce eksik bilgiyi bul, sonra istenen işlemi yap.",
        trap: "13 diyenler 9 + 4 = 13 yapıyor; önce kardeşin yaşını bulmak gerekiyor.",
        similar: "Benzer: Ece 10, ablası 3 yaş büyük → toplam 10 + 13 = 23.",
        difficulty: "medium",
      },
      {
        id: "z-problem-11",
        text: "Bir defter 6 TL, bir kalem 4 TL'dir. 2 defter ve 1 kalem alan biri kaç TL öder?",
        choices: ["10", "14", "16", "20"],
        answerIndex: 2,
        explanation:
          "Defterler: 2 × 6 = 12 TL. Kalem: 4 TL. Toplam: 12 + 4 = 16 TL.",
        similar: "Benzer: 3 silgi (2 TL) + 1 defter (6 TL) = 6 + 6 = 12 TL.",
        difficulty: "medium",
      },
      {
        id: "z-problem-12",
        text: "Toplamları 20, farkları 4 olan iki sayıdan büyük olan kaçtır?",
        choices: ["8", "10", "12", "14"],
        answerIndex: 2,
        explanation:
          "Pratik formül: büyük sayı = (toplam + fark) / 2 = (20 + 4) / 2 = 12. Küçük olan: 20 − 12 = 8. Kontrol: 12 + 8 = 20 ✓ ve 12 − 8 = 4 ✓",
        similar: "Benzer: toplam 10, fark 2 → büyük (10+2)/2 = 6, küçük 4.",
        difficulty: "hard",
      },
      {
        id: "z-problem-13",
        text: "Bir çiftlikte tavuklar ve koyunlar toplam 10 hayvandır ve toplam 28 ayakları vardır. Kaç koyun vardır? (Tavuk 2, koyun 4 ayaklıdır)",
        choices: ["3", "4", "5", "6"],
        answerIndex: 1,
        explanation:
          "Deneme yolu: hepsi tavuk olsaydı 10 × 2 = 20 ayak olurdu. Fazladan 28 − 20 = 8 ayak var. Her koyun, tavuğa göre 2 fazla ayak getirir: 8 ÷ 2 = 4 koyun. Kontrol: 4 koyun (16) + 6 tavuk (12) = 28 ✓",
        similar: "Benzer: 5 hayvan, 14 ayak → 2 koyun, 3 tavuk.",
        difficulty: "hard",
      },
      {
        id: "z-problem-14",
        text: "Bir sayının yarısının 3 fazlası 8'dir. Bu sayı kaçtır?",
        choices: ["5", "10", "11", "22"],
        answerIndex: 1,
        explanation:
          "Tersinden çöz: '3 fazlası 8' ise yarısı = 8 − 3 = 5. Yarısı 5 olan sayı = 5 × 2 = 10. Denklemle: x/2 + 3 = 8 → x/2 = 5 → x = 10.",
        similar: "Benzer: yarısının 1 fazlası 6 olan sayı: yarısı 5 → sayı 10.",
        difficulty: "hard",
      },
      {
        id: "z-problem-15",
        text: "Bir merdivenin 5. basamağındayım. 3 basamak çıkıp 2 basamak indim, sonra 4 basamak daha çıktım. Şimdi kaçıncı basamaktayım?",
        choices: ["8", "9", "10", "12"],
        answerIndex: 2,
        explanation:
          "Adım adım izle: 5 → çık 3 → 8 → in 2 → 6 → çık 4 → 10. Hareket problemlerinde her hamleyi sırayla uygula; çıkmak +, inmek −.",
        similar: "Benzer: 3. kattan 2 kat çık, 1 in → 3 + 2 − 1 = 4. kat.",
        difficulty: "hard",
      },
    ],
  },
];
