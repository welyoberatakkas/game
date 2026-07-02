/**
 * 📚 SORU BANKASI
 * ----------------
 * Yeni soru eklemek çok kolay! İlgili konunun "questions" dizisine
 * aşağıdaki şablonu kopyalayıp doldurman yeterli:
 *
 * {
 *   id: "konuKodu-9",                // benzersiz bir id ver (konu kodu + numara)
 *   text: "Soru metni buraya",
 *   choices: ["A", "B", "C", "D"],   // her zaman 4 şık
 *   answerIndex: 0,                  // doğru şıkkın sırası (0 = A, 1 = B, 2 = C, 3 = D)
 *   explanation: "Adım adım çözüm anlatımı buraya",
 *   difficulty: "easy",              // "easy" | "medium" | "hard"
 * }
 */

export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  text: string;
  choices: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
  /** Yanlış cevapta gösterilen minik benzer örnek (isteğe bağlı) */
  similar?: string;
  /** Bu soruda en sık düşülen tuzağın açıklaması (isteğe bağlı) */
  trap?: string;
}

export interface Topic {
  id: string;
  name: string;
  emoji: string;
  /** Kart rengi için Tailwind sınıfları */
  color: string;
  questions: Question[];
}

export const TOPICS: Topic[] = [
  // ────────────────────────────────────────────────
  // 1) TEMEL KAVRAMLAR
  // ────────────────────────────────────────────────
  {
    id: "temel",
    name: "Temel Kavramlar",
    emoji: "🌸",
    color: "from-pink-200 to-rose-100",
    questions: [
      {
        id: "temel-1",
        text: "a ve b birer tek sayıdır. Buna göre aşağıdakilerden hangisi her zaman çift sayıdır?",
        choices: ["a · b", "a + b", "a + 2", "b + 4"],
        answerIndex: 1,
        explanation:
          "Tek sayıların özelliklerini hatırlayalım: tek + tek = çift, tek · tek = tek olur. a + b iki tek sayının toplamı olduğu için her zaman çifttir. a · b tektir, a + 2 ve b + 4 ise tek sayıya çift eklendiği için yine tek kalır.",
        difficulty: "easy",
      },
      {
        id: "temel-2",
        text: "Ardışık üç doğal sayının toplamı 36 olduğuna göre bu sayıların en büyüğü kaçtır?",
        choices: ["11", "12", "13", "14"],
        answerIndex: 2,
        explanation:
          "Ardışık üç sayıyı n−1, n, n+1 olarak yazalım. Toplamları 3n olur: 3n = 36, buradan n = 12. Yani sayılar 11, 12 ve 13'tür. En büyüğü 13'tür. İpucu: ardışık sayıların toplamında ortadaki sayı her zaman ortalamadır!",
        difficulty: "easy",
      },
      {
        id: "temel-3",
        text: "İki basamaklı en büyük çift doğal sayı ile iki basamaklı en küçük doğal sayının toplamı kaçtır?",
        choices: ["106", "108", "110", "112"],
        answerIndex: 1,
        explanation:
          "İki basamaklı en büyük çift sayı 98'dir (99 tek olduğu için olmaz). İki basamaklı en küçük doğal sayı 10'dur. Toplam: 98 + 10 = 108.",
        difficulty: "easy",
      },
      {
        id: "temel-4",
        text: "a çift, b tek sayı olduğuna göre a · b + b ifadesi için ne söylenebilir?",
        choices: [
          "Her zaman çifttir",
          "Her zaman tektir",
          "Bazen tek bazen çifttir",
          "Her zaman negatiftir",
        ],
        answerIndex: 1,
        explanation:
          "Adım adım gidelim: a · b = çift · tek = çift olur. Sonra çift + tek = tek. Yani a · b + b her zaman tektir. Kural: çarpımda bir tane bile çift varsa sonuç çifttir; toplamda ise tek sayı adedi önemlidir.",
        difficulty: "medium",
      },
      {
        id: "temel-5",
        text: "Ardışık dört çift sayının toplamı 60 olduğuna göre en küçüğü kaçtır?",
        choices: ["10", "12", "14", "16"],
        answerIndex: 1,
        explanation:
          "En küçük çift sayıya n dersek sayılar n, n+2, n+4, n+6 olur. Toplamları: 4n + 12 = 60. Buradan 4n = 48 ve n = 12. Kontrol edelim: 12 + 14 + 16 + 18 = 60 ✓",
        difficulty: "medium",
      },
      {
        id: "temel-6",
        text: "x negatif bir tam sayı olduğuna göre aşağıdakilerden hangisi her zaman en büyüktür?",
        choices: ["x", "2x", "x²", "x³"],
        answerIndex: 2,
        explanation:
          "Negatif bir sayının karesi her zaman pozitiftir çünkü negatif · negatif = pozitif. x, 2x ve x³ ise negatif kalır. Pozitif bir sayı her zaman negatiften büyük olduğu için x² en büyüktür. Örnek: x = −2 için x² = 4, ama x = −2, 2x = −4, x³ = −8.",
        difficulty: "medium",
      },
      {
        id: "temel-7",
        text: "a, b, c pozitif tam sayılardır. a · b = 24 ve b · c = 36 olduğuna göre b'nin alabileceği en büyük değer kaçtır?",
        choices: ["6", "8", "12", "24"],
        answerIndex: 2,
        explanation:
          "b hem 24'ü hem 36'yı tam bölmelidir (çünkü a = 24/b ve c = 36/b tam sayı olmalı). Yani b, 24 ile 36'nın ortak bölenidir. En büyük ortak bölen: EBOB(24, 36) = 12. Kontrol: b = 12 için a = 2 ve c = 3, ikisi de tam sayı ✓",
        difficulty: "hard",
      },
      {
        id: "temel-8",
        text: "5! − 4! işleminin sonucu kaçtır? (n! = 1'den n'ye kadar sayıların çarpımı)",
        choices: ["24", "96", "100", "116"],
        answerIndex: 1,
        explanation:
          "Önce faktöriyelleri hesaplayalım: 4! = 1·2·3·4 = 24 ve 5! = 5 · 4! = 120. O zaman 5! − 4! = 120 − 24 = 96. Kısa yol: 5! − 4! = 4!(5 − 1) = 24 · 4 = 96.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 2) SAYILAR
  // ────────────────────────────────────────────────
  {
    id: "sayilar",
    name: "Sayılar",
    emoji: "🔢",
    color: "from-purple-200 to-violet-100",
    questions: [
      {
        id: "sayilar-1",
        text: "4372 sayısında 3 rakamının basamak değeri kaçtır?",
        choices: ["3", "30", "300", "3000"],
        answerIndex: 2,
        explanation:
          "4372 sayısında 3 rakamı yüzler basamağındadır. Basamak değeri = rakam × bulunduğu basamak: 3 × 100 = 300. Not: 'sayı değeri' sorulsaydı cevap sadece 3 olurdu.",
        difficulty: "easy",
      },
      {
        id: "sayilar-2",
        text: "Rakamları birbirinden farklı üç basamaklı en küçük doğal sayı kaçtır?",
        choices: ["100", "102", "120", "123"],
        answerIndex: 1,
        explanation:
          "En küçük sayı için yüzler basamağına en küçük rakamı koymalıyız ama 0 olamaz, o yüzden 1. Onlar basamağına kalan en küçük rakam 0, birler basamağına ise 2 gelir (1 ve 0 kullanıldı). Sonuç: 102. (100 olmaz çünkü iki tane 0 var, rakamlar farklı olmalı.)",
        difficulty: "easy",
      },
      {
        id: "sayilar-3",
        text: "(−3) + (+7) − (−2) işleminin sonucu kaçtır?",
        choices: ["2", "4", "6", "8"],
        answerIndex: 2,
        explanation:
          "Adım adım: (−3) + (+7) = 4. Sonra −(−2) demek +2 demektir (eksinin eksisi artı olur). 4 + 2 = 6.",
        difficulty: "easy",
      },
      {
        id: "sayilar-4",
        text: "İki basamaklı bir sayının rakamları yer değiştirdiğinde sayı 27 artıyor. Bu sayının rakamları farkı kaçtır?",
        choices: ["2", "3", "4", "5"],
        answerIndex: 1,
        explanation:
          "Sayı 'ab' olsun, değeri 10a + b. Rakamlar yer değişince 10b + a olur. Fark: (10b + a) − (10a + b) = 9(b − a) = 27. Buradan b − a = 3. Yani rakamların farkı 3'tür. Örnek: 25 → 52, fark 27 ✓",
        difficulty: "medium",
      },
      {
        id: "sayilar-5",
        text: "a = 2 ve b = −3 olduğuna göre a² − b² ifadesinin değeri kaçtır?",
        choices: ["−5", "−1", "5", "13"],
        answerIndex: 0,
        explanation:
          "Yerine koyalım: a² = 2² = 4. b² = (−3)² = 9 (negatif sayının karesi pozitiftir!). O halde a² − b² = 4 − 9 = −5. Dikkat: b² ile −b² farklıdır, kare işlemi işareti yutar.",
        difficulty: "medium",
      },
      {
        id: "sayilar-6",
        text: "x ve y tam sayılardır. x · y = −12 ve x + y = −1 olduğuna göre x − y'nin alabileceği değerlerden biri hangisidir?",
        choices: ["5", "6", "7", "8"],
        answerIndex: 2,
        explanation:
          "Çarpımı −12, toplamı −1 olan iki tam sayı arayalım: 3 ve −4. Kontrol: 3 · (−4) = −12 ✓ ve 3 + (−4) = −1 ✓. O halde x − y ya 3 − (−4) = 7 ya da −4 − 3 = −7 olur. Şıklarda 7 var.",
        difficulty: "medium",
      },
      {
        id: "sayilar-7",
        text: "Birbirinden farklı iki basamaklı üç doğal sayının toplamı en çok kaç olabilir?",
        choices: ["294", "295", "297", "300"],
        answerIndex: 0,
        explanation:
          "Toplamın en büyük olması için en büyük iki basamaklı sayıları seçmeliyiz. Ama sayılar farklı olmalı: 99, 98 ve 97. Toplam: 99 + 98 + 97 = 294.",
        difficulty: "hard",
      },
      {
        id: "sayilar-8",
        text: "n bir tam sayı olmak üzere 3n + 2 ifadesi aşağıdakilerden hangisine eşit olamaz?",
        choices: ["8", "11", "14", "15"],
        answerIndex: 3,
        explanation:
          "3n + 2 = sonuç ise, sonuçtan 2 çıkınca 3'e tam bölünmelidir. Deneyelim: 8−2=6 ✓ (n=2), 11−2=9 ✓ (n=3), 14−2=12 ✓ (n=4), ama 15−2=13 ve 13 üçe bölünmez ✗. Yani 3n + 2 hiçbir zaman 15 olamaz.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 3) BÖLME VE BÖLÜNEBİLME
  // ────────────────────────────────────────────────
  {
    id: "bolme",
    name: "Bölme ve Bölünebilme",
    emoji: "✂️",
    color: "from-rose-200 to-pink-100",
    questions: [
      {
        id: "bolme-1",
        text: "47 sayısı 6'ya bölündüğünde kalan kaç olur?",
        choices: ["3", "4", "5", "6"],
        answerIndex: 2,
        explanation:
          "6'nın katlarını düşünelim: 6 × 7 = 42, 6 × 8 = 48 (bu 47'yi geçer). Yani bölüm 7'dir ve 47 = 6 × 7 + 5. Kalan 5 olur. Kural: kalan her zaman bölenden küçüktür.",
        difficulty: "easy",
      },
      {
        id: "bolme-2",
        text: "Aşağıdaki sayılardan hangisi 3 ile tam bölünür?",
        choices: ["124", "231", "145", "215"],
        answerIndex: 1,
        explanation:
          "3'e bölünebilme kuralı: rakamların toplamı 3'ün katı olmalıdır. 231 için: 2 + 3 + 1 = 6 ve 6, 3'e bölünür ✓. Diğerleri: 124 → 7 ✗, 145 → 10 ✗, 215 → 8 ✗.",
        difficulty: "easy",
      },
      {
        id: "bolme-3",
        text: "Aşağıdaki sayılardan hangisi hem 2'ye hem de 5'e tam bölünür?",
        choices: ["125", "130", "132", "145"],
        answerIndex: 1,
        explanation:
          "Hem 2'ye hem 5'e bölünen sayı 10'a bölünür, yani son rakamı 0 olmalıdır. Şıklardan sadece 130'un son rakamı 0'dır. 125 ve 145 sadece 5'e, 132 sadece 2'ye bölünür.",
        difficulty: "easy",
      },
      {
        id: "bolme-4",
        text: "Üç basamaklı 4A2 sayısı 3'e tam bölündüğüne göre A yerine kaç farklı rakam yazılabilir?",
        choices: ["2", "3", "4", "5"],
        answerIndex: 2,
        explanation:
          "Rakamlar toplamı: 4 + A + 2 = 6 + A. Bunun 3'ün katı olması gerekir. 6 zaten 3'ün katı olduğundan A da 3'ün katı olmalı: A ∈ {0, 3, 6, 9}. Yani 4 farklı rakam yazılabilir.",
        difficulty: "medium",
      },
      {
        id: "bolme-5",
        text: "Dört basamaklı 52A7 sayısı 9'a tam bölündüğüne göre A kaçtır?",
        choices: ["2", "3", "4", "5"],
        answerIndex: 2,
        explanation:
          "9'a bölünebilme kuralı: rakamların toplamı 9'un katı olmalı. 5 + 2 + A + 7 = 14 + A. 9'un katı olan en yakın sayı 18'dir: 14 + A = 18, yani A = 4. (A bir rakam olduğu için 27'ye tamamlayamayız, 14 + A en çok 23 olabilir.)",
        difficulty: "medium",
      },
      {
        id: "bolme-6",
        text: "Bir sayı 8'e bölündüğünde bölüm 12, kalan 5 oluyor. Bu sayı kaçtır?",
        choices: ["96", "99", "101", "104"],
        answerIndex: 2,
        explanation:
          "Bölme özdeşliği: Bölünen = Bölen × Bölüm + Kalan. Yerine koyalım: 8 × 12 + 5 = 96 + 5 = 101.",
        difficulty: "medium",
      },
      {
        id: "bolme-7",
        text: "24 litre ve 36 litre su dolu iki bidondaki su, hiç artmayacak şekilde birbirine eşit ve mümkün olan en büyük kaplara paylaştırılacaktır. En az kaç kap gerekir?",
        choices: ["4", "5", "6", "12"],
        answerIndex: 1,
        explanation:
          "Kapların en büyük olması için kap hacmi EBOB(24, 36) olmalıdır. 24 = 2³·3 ve 36 = 2²·3², EBOB = 2²·3 = 12 litre. Kap sayısı: 24/12 + 36/12 = 2 + 3 = 5 kap. İpucu: 'en büyük parça, en az kap' gördüğünde EBOB düşün!",
        difficulty: "hard",
      },
      {
        id: "bolme-8",
        text: "Hem 4'e hem de 6'ya tam bölünebilen en küçük üç basamaklı doğal sayı kaçtır?",
        choices: ["100", "104", "108", "112"],
        answerIndex: 2,
        explanation:
          "Hem 4'e hem 6'ya bölünen sayılar EKOK(4, 6) = 12'nin katlarıdır. 12'nin katlarını takip edelim: 96 (iki basamaklı), 108 (üç basamaklı ✓). Yani cevap 108. Kontrol: 108/4 = 27 ✓, 108/6 = 18 ✓.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 4) RASYONEL SAYILAR
  // ────────────────────────────────────────────────
  {
    id: "rasyonel",
    name: "Rasyonel Sayılar",
    emoji: "🍰",
    color: "from-amber-100 to-orange-100",
    questions: [
      {
        id: "rasyonel-1",
        text: "1/2 + 1/4 işleminin sonucu kaçtır?",
        choices: ["2/6", "1/3", "3/4", "2/4"],
        answerIndex: 2,
        explanation:
          "Kesirleri toplamak için paydaları eşitleriz. 1/2 = 2/4 yaparız. Sonra 2/4 + 1/4 = 3/4. Kural: paydalar eşitken sadece paylar toplanır, payda aynı kalır.",
        difficulty: "easy",
      },
      {
        id: "rasyonel-2",
        text: "3/5'i 15 olan sayı kaçtır?",
        choices: ["20", "25", "30", "35"],
        answerIndex: 1,
        explanation:
          "Sayıya x diyelim: x · 3/5 = 15. Her iki tarafı 5/3 ile çarparsak x = 15 · 5/3 = 25. Mantığı: 3 parçası 15 ise 1 parçası 5'tir; sayının tamamı 5 parça olduğundan 5 · 5 = 25.",
        difficulty: "easy",
      },
      {
        id: "rasyonel-3",
        text: "1/2, 2/3 ve 3/4 kesirlerinden en büyüğü hangisidir?",
        choices: ["1/2", "2/3", "3/4", "Hepsi eşittir"],
        answerIndex: 2,
        explanation:
          "Paydaları 12'de eşitleyelim: 1/2 = 6/12, 2/3 = 8/12, 3/4 = 9/12. En büyük pay 9 olduğundan en büyük kesir 3/4'tür. Pratik yol: hepsinin 1'e uzaklığına bak; 3/4, 1'e en yakın olandır.",
        difficulty: "easy",
      },
      {
        id: "rasyonel-4",
        text: "0,25 + 1/2 işleminin sonucu kaçtır?",
        choices: ["0,50", "0,65", "0,75", "0,90"],
        answerIndex: 2,
        explanation:
          "İkisini de ondalık yazalım: 1/2 = 0,50. O zaman 0,25 + 0,50 = 0,75. Kesirli düşünmek istersen: 0,25 = 1/4, ve 1/4 + 2/4 = 3/4 = 0,75.",
        difficulty: "medium",
      },
      {
        id: "rasyonel-5",
        text: "(2/3) ÷ (4/9) işleminin sonucu kaçtır?",
        choices: ["8/27", "2/3", "4/3", "3/2"],
        answerIndex: 3,
        explanation:
          "Kesir bölmesinde ikinci kesir ters çevrilip çarpılır: (2/3) ÷ (4/9) = (2/3) · (9/4) = 18/12 = 3/2. Sadeleştirme ile: 2 ile 4 → 1 ve 2; 9 ile 3 → 3 ve 1. Sonuç (1·3)/(1·2) = 3/2.",
        difficulty: "medium",
      },
      {
        id: "rasyonel-6",
        text: "Bir sayının 2/5'i ile 1/4'ünün toplamı 26'dır. Bu sayı kaçtır?",
        choices: ["30", "40", "50", "60"],
        answerIndex: 1,
        explanation:
          "Sayıya x diyelim: (2/5)x + (1/4)x = 26. Paydaları 20'de eşitleyelim: (8/20)x + (5/20)x = (13/20)x = 26. Buradan x = 26 · 20/13 = 40. Kontrol: 40'ın 2/5'i 16, 1/4'ü 10, toplam 26 ✓",
        difficulty: "medium",
      },
      {
        id: "rasyonel-7",
        text: "a = 7/8, b = 8/9, c = 9/10 olduğuna göre doğru sıralama hangisidir?",
        choices: ["a < b < c", "c < b < a", "b < a < c", "a < c < b"],
        answerIndex: 0,
        explanation:
          "Her kesrin 1'e uzaklığına bakalım: 1 − 7/8 = 1/8, 1 − 8/9 = 1/9, 1 − 9/10 = 1/10. Uzaklığı en küçük olan 1'e en yakın, yani en büyüktür. 1/10 < 1/9 < 1/8 olduğundan c en büyük, a en küçüktür: a < b < c. Kural: payı ve paydası birer artan bu tip kesirler büyür!",
        difficulty: "hard",
      },
      {
        id: "rasyonel-8",
        text: "(1/2 − 1/3) ÷ (1/6) işleminin sonucu kaçtır?",
        choices: ["1/6", "1/3", "1", "6"],
        answerIndex: 2,
        explanation:
          "Önce parantez: 1/2 − 1/3 için payda 6'da eşitleriz: 3/6 − 2/6 = 1/6. Sonra bölme: (1/6) ÷ (1/6) = 1. Bir sayının kendisine bölümü her zaman 1'dir.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 5) DENKLEM
  // ────────────────────────────────────────────────
  {
    id: "denklem",
    name: "Denklem",
    emoji: "⚖️",
    color: "from-violet-200 to-purple-100",
    questions: [
      {
        id: "denklem-1",
        text: "2x + 5 = 13 denkleminde x kaçtır?",
        choices: ["3", "4", "5", "6"],
        answerIndex: 1,
        explanation:
          "5'i karşı tarafa işaret değiştirerek atalım: 2x = 13 − 5 = 8. Sonra 2'ye bölelim: x = 4. Kontrol: 2·4 + 5 = 13 ✓",
        difficulty: "easy",
      },
      {
        id: "denklem-2",
        text: "x − 7 = 15 denkleminde x kaçtır?",
        choices: ["8", "18", "22", "25"],
        answerIndex: 2,
        explanation:
          "−7'yi karşıya +7 olarak geçirelim: x = 15 + 7 = 22. Denklemin mantığı terazidir: bir taraftan çıkanı diğer tarafa eklersin, denge bozulmaz.",
        difficulty: "easy",
      },
      {
        id: "denklem-3",
        text: "3(x − 2) = 12 denkleminde x kaçtır?",
        choices: ["4", "5", "6", "7"],
        answerIndex: 2,
        explanation:
          "İki yol var. 1. yol: iki tarafı 3'e böl: x − 2 = 4, buradan x = 6. 2. yol: parantezi dağıt: 3x − 6 = 12, 3x = 18, x = 6. İkisi de aynı sonucu verir.",
        difficulty: "easy",
      },
      {
        id: "denklem-4",
        text: "5x − 3 = 2x + 9 denkleminde x kaçtır?",
        choices: ["2", "3", "4", "6"],
        answerIndex: 2,
        explanation:
          "x'leri sola, sayıları sağa toplayalım: 5x − 2x = 9 + 3. Yani 3x = 12 ve x = 4. Kontrol: sol taraf 5·4−3 = 17, sağ taraf 2·4+9 = 17 ✓",
        difficulty: "medium",
      },
      {
        id: "denklem-5",
        text: "x/3 + 2 = 7 denkleminde x kaçtır?",
        choices: ["9", "12", "15", "18"],
        answerIndex: 2,
        explanation:
          "Önce 2'yi karşıya atalım: x/3 = 5. Sonra iki tarafı 3 ile çarpalım: x = 15. Kontrol: 15/3 + 2 = 5 + 2 = 7 ✓",
        difficulty: "medium",
      },
      {
        id: "denklem-6",
        text: "2(x + 3) = 3(x − 1) denkleminde x kaçtır?",
        choices: ["6", "7", "8", "9"],
        answerIndex: 3,
        explanation:
          "Parantezleri açalım: 2x + 6 = 3x − 3. x'leri bir tarafta toplayalım: 6 + 3 = 3x − 2x, yani x = 9. Kontrol: 2(9+3) = 24 ve 3(9−1) = 24 ✓",
        difficulty: "medium",
      },
      {
        id: "denklem-7",
        text: "x + y = 12 ve x − y = 4 olduğuna göre x · y kaçtır?",
        choices: ["24", "32", "36", "40"],
        answerIndex: 1,
        explanation:
          "İki denklemi taraf tarafa toplayalım: (x+y) + (x−y) = 12 + 4, yani 2x = 16 ve x = 8. Yerine koyunca y = 12 − 8 = 4. Sonuç: x · y = 8 · 4 = 32.",
        difficulty: "hard",
      },
      {
        id: "denklem-8",
        text: "Bir sayının 3 katının 5 fazlası, aynı sayının 5 katının 7 eksiğine eşittir. Bu sayı kaçtır?",
        choices: ["4", "5", "6", "7"],
        answerIndex: 2,
        explanation:
          "Sayıya x diyelim ve cümleyi denkleme çevirelim: 3x + 5 = 5x − 7. Sayıları bir tarafa toplayalım: 5 + 7 = 5x − 3x, yani 12 = 2x ve x = 6. Kontrol: 3·6+5 = 23 ve 5·6−7 = 23 ✓",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 6) PROBLEMLER
  // ────────────────────────────────────────────────
  {
    id: "problemler",
    name: "Problemler",
    emoji: "🧩",
    color: "from-sky-200 to-cyan-100",
    questions: [
      {
        id: "problemler-1",
        text: "Ali 12, babası 40 yaşındadır. Kaç yıl sonra babasının yaşı Ali'nin yaşının 3 katı olur?",
        choices: ["2", "3", "4", "5"],
        answerIndex: 0,
        explanation:
          "t yıl sonra Ali 12 + t, babası 40 + t yaşında olur. Şart: 40 + t = 3(12 + t). Açalım: 40 + t = 36 + 3t, buradan 4 = 2t ve t = 2. Kontrol: 2 yıl sonra Ali 14, babası 42 = 3 × 14 ✓",
        difficulty: "easy",
      },
      {
        id: "problemler-2",
        text: "Bir kalem 7 TL, bir defter 12 TL'dir. 3 kalem ve 2 defter alan biri kaç TL öder?",
        choices: ["43", "45", "47", "49"],
        answerIndex: 1,
        explanation:
          "Kalemler: 3 × 7 = 21 TL. Defterler: 2 × 12 = 24 TL. Toplam: 21 + 24 = 45 TL.",
        difficulty: "easy",
      },
      {
        id: "problemler-3",
        text: "Bir otobüste 45 yolcu vardır. Durakta 12 kişi inip 8 kişi binmiştir. Otobüste kaç yolcu vardır?",
        choices: ["39", "41", "43", "49"],
        answerIndex: 1,
        explanation: "İnenleri çıkar, binenleri ekle: 45 − 12 + 8 = 33 + 8 = 41 yolcu.",
        difficulty: "easy",
      },
      {
        id: "problemler-4",
        text: "Anne ile kızının yaşları toplamı 48'dir. Anne, kızından 24 yaş büyük olduğuna göre kızı kaç yaşındadır?",
        choices: ["10", "12", "14", "16"],
        answerIndex: 1,
        explanation:
          "Kızın yaşına x dersek anne x + 24 olur. Toplam: x + x + 24 = 48, yani 2x = 24 ve x = 12. Pratik kural: (toplam − fark) / 2 = küçük olan → (48 − 24)/2 = 12.",
        difficulty: "medium",
      },
      {
        id: "problemler-5",
        text: "Bir işi Ali tek başına 6 günde, Veli tek başına 12 günde bitiriyor. İkisi birlikte aynı işi kaç günde bitirir?",
        choices: ["3", "4", "5", "9"],
        answerIndex: 1,
        explanation:
          "Bir günde yaptıkları iş: Ali 1/6, Veli 1/12. Birlikte: 1/6 + 1/12 = 2/12 + 1/12 = 3/12 = 1/4. Günde işin 1/4'ünü yapıyorlarsa iş 4 günde biter. Dikkat: cevap asla günlerin ortalaması (9) değildir!",
        difficulty: "medium",
      },
      {
        id: "problemler-6",
        text: "120 km'lik yolu 2 saatte giden bir araç, aynı hızla 5 saatte kaç km yol alır?",
        choices: ["240", "280", "300", "320"],
        answerIndex: 2,
        explanation:
          "Önce hızı bulalım: Hız = Yol / Zaman = 120 / 2 = 60 km/sa. Sonra: Yol = Hız × Zaman = 60 × 5 = 300 km.",
        difficulty: "medium",
      },
      {
        id: "problemler-7",
        text: "Toplamları 45 olan iki sayıdan büyüğü, küçüğünün 4 katıdır. Bu iki sayının farkı kaçtır?",
        choices: ["25", "26", "27", "28"],
        answerIndex: 2,
        explanation:
          "Küçük sayıya x dersek büyük 4x olur. Toplam: x + 4x = 5x = 45, yani x = 9. Büyük sayı 4 × 9 = 36. Fark: 36 − 9 = 27.",
        difficulty: "hard",
      },
      {
        id: "problemler-8",
        text: "Bir baba ile oğlunun yaşları toplamı 56'dır. 4 yıl önce babanın yaşı oğlunun yaşının 5 katı olduğuna göre baba bugün kaç yaşındadır?",
        choices: ["40", "42", "44", "46"],
        answerIndex: 2,
        explanation:
          "4 yıl önce ikisinin de yaşı 4 azdı, toplam: 56 − 8 = 48. O gün baba oğlunun 5 katıysa toplam 6 birimdir: 1 birim = 48/6 = 8. Yani oğul 8, baba 40'tı. Bugün baba 40 + 4 = 44 yaşındadır. Kontrol: oğul bugün 12, toplam 56 ✓",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 7) YÜZDE, KAR-ZARAR
  // ────────────────────────────────────────────────
  {
    id: "yuzde",
    name: "Yüzde, Kar-Zarar",
    emoji: "💰",
    color: "from-emerald-200 to-teal-100",
    questions: [
      {
        id: "yuzde-1",
        text: "200 sayısının %25'i kaçtır?",
        choices: ["25", "40", "50", "75"],
        answerIndex: 2,
        explanation:
          "%25 demek 25/100 yani 1/4 demektir. 200'ün 1/4'ü: 200 / 4 = 50. Genel formül: sayı × yüzde / 100 → 200 × 25 / 100 = 50.",
        difficulty: "easy",
      },
      {
        id: "yuzde-2",
        text: "80 TL olan bir ürüne %10 zam yapılırsa yeni fiyat kaç TL olur?",
        choices: ["86", "88", "90", "92"],
        answerIndex: 1,
        explanation:
          "Zam miktarı: 80 × 10 / 100 = 8 TL. Yeni fiyat: 80 + 8 = 88 TL. Kısa yol: %10 zam, fiyatı 1,10 ile çarpmak demektir: 80 × 1,10 = 88.",
        difficulty: "easy",
      },
      {
        id: "yuzde-3",
        text: "40 kişilik bir sınıfın %60'ı kızdır. Sınıfta kaç kız öğrenci vardır?",
        choices: ["20", "22", "24", "26"],
        answerIndex: 2,
        explanation: "40 × 60 / 100 = 24 kız öğrenci. Kalan 16 öğrenci (%40) erkektir.",
        difficulty: "easy",
      },
      {
        id: "yuzde-4",
        text: "120 TL'ye alınan bir ürün %25 kârla kaç TL'ye satılır?",
        choices: ["135", "140", "145", "150"],
        answerIndex: 3,
        explanation:
          "Kâr: 120 × 25 / 100 = 30 TL. Satış fiyatı: 120 + 30 = 150 TL. Kısa yol: %25 kâr = maliyet × 1,25 → 120 × 1,25 = 150.",
        difficulty: "medium",
      },
      {
        id: "yuzde-5",
        text: "%20 indirimle 160 TL'ye satılan bir ürünün indirimsiz fiyatı kaç TL'dir?",
        choices: ["180", "190", "200", "220"],
        answerIndex: 2,
        explanation:
          "İndirimsiz fiyata x diyelim. %20 indirim sonrası fiyat x'in %80'idir: x × 0,80 = 160. Buradan x = 160 / 0,80 = 200 TL. Dikkat: 160'ın %20 fazlası (192) değil! İndirim hep ilk fiyat üzerinden hesaplanır.",
        difficulty: "medium",
      },
      {
        id: "yuzde-6",
        text: "Bir sayının %30'u 45 olduğuna göre bu sayı kaçtır?",
        choices: ["120", "135", "150", "165"],
        answerIndex: 2,
        explanation:
          "Sayıya x diyelim: x × 30 / 100 = 45. Buradan x = 45 × 100 / 30 = 150. Mantığı: %30'u 45 ise %10'u 15'tir, %100'ü de 150 olur.",
        difficulty: "medium",
      },
      {
        id: "yuzde-7",
        text: "100 TL olan bir ürüne önce %20 zam yapılıyor, sonra yeni fiyat üzerinden %20 indirim uygulanıyor. Son fiyat kaç TL olur?",
        choices: ["96", "98", "100", "104"],
        answerIndex: 0,
        explanation:
          "Zam sonrası: 100 × 1,20 = 120 TL. İndirim, yeni fiyat üzerinden: 120 × 0,80 = 96 TL. Sürpriz: fiyat başa dönmez! Çünkü %20 indirim, daha büyük bir sayı olan 120'nin üzerinden hesaplanır.",
        difficulty: "hard",
      },
      {
        id: "yuzde-8",
        text: "Bir satıcı bir malı %25 kârla 250 TL'ye satıyor. Malın alış fiyatı (maliyeti) kaç TL'dir?",
        choices: ["180", "200", "220", "225"],
        answerIndex: 1,
        explanation:
          "Maliyete x diyelim. %25 kârla satış: x × 1,25 = 250. Buradan x = 250 / 1,25 = 200 TL. Dikkat: 250'nin %25 eksiği (187,5) değil! Kâr her zaman alış fiyatı üzerinden hesaplanır.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 8) ORAN-ORANTI
  // ────────────────────────────────────────────────
  {
    id: "oran",
    name: "Oran-Orantı",
    emoji: "🎀",
    color: "from-fuchsia-200 to-pink-100",
    questions: [
      {
        id: "oran-1",
        text: "a/b = 2/3 ve b = 12 olduğuna göre a kaçtır?",
        choices: ["6", "8", "9", "10"],
        answerIndex: 1,
        explanation:
          "a/12 = 2/3 yazalım. İçler dışlar çarpımı: 3a = 24, yani a = 8. Mantığı: b, 3'ün 4 katı (12); o zaman a da 2'nin 4 katı olmalı: 8.",
        difficulty: "easy",
      },
      {
        id: "oran-2",
        text: "3 kalem 12 TL ise aynı kalemlerden 7 tanesi kaç TL'dir?",
        choices: ["24", "26", "28", "30"],
        answerIndex: 2,
        explanation:
          "Önce bir kalemin fiyatı: 12 / 3 = 4 TL. Sonra 7 kalem: 7 × 4 = 28 TL. Bu doğru orantıdır: kalem sayısı artınca fiyat da aynı oranda artar.",
        difficulty: "easy",
      },
      {
        id: "oran-3",
        text: "Bir haritada 1 cm, gerçekte 10 km'yi göstermektedir. Haritada 7 cm olan yol gerçekte kaç km'dir?",
        choices: ["17", "35", "70", "700"],
        answerIndex: 2,
        explanation: "1 cm → 10 km ise 7 cm → 7 × 10 = 70 km. Basit bir doğru orantı.",
        difficulty: "easy",
      },
      {
        id: "oran-4",
        text: "x/y = 3/4 ve x + y = 28 olduğuna göre x kaçtır?",
        choices: ["9", "12", "15", "16"],
        answerIndex: 1,
        explanation:
          "Oran 3/4 ise x = 3k, y = 4k diyebiliriz. Toplam: 3k + 4k = 7k = 28, yani k = 4. O halde x = 3 × 4 = 12 (ve y = 16). Oran sorularında 'k çarpanı' yöntemi hayat kurtarır!",
        difficulty: "medium",
      },
      {
        id: "oran-5",
        text: "6 işçi bir işi 10 günde bitiriyor. Aynı işi 4 işçi kaç günde bitirir?",
        choices: ["12", "14", "15", "16"],
        answerIndex: 2,
        explanation:
          "İşçi sayısı azalınca gün sayısı artar: bu ters orantıdır. Toplam iş: 6 × 10 = 60 işçi-gün. 4 işçi için: 60 / 4 = 15 gün. Kural: ters orantıda çarpımlar sabittir.",
        difficulty: "medium",
      },
      {
        id: "oran-6",
        text: "a : b : c = 2 : 3 : 5 ve a + b + c = 40 olduğuna göre c kaçtır?",
        choices: ["8", "12", "16", "20"],
        answerIndex: 3,
        explanation:
          "a = 2k, b = 3k, c = 5k diyelim. Toplam: 2k + 3k + 5k = 10k = 40, yani k = 4. c = 5 × 4 = 20. (a = 8 ve b = 12 olur.)",
        difficulty: "medium",
      },
      {
        id: "oran-7",
        text: "x ile y doğru orantılı, x ile z ters orantılıdır. x = 2 iken y = 6 ve z = 9'dur. x = 6 olduğunda y + z kaçtır?",
        choices: ["18", "21", "24", "27"],
        answerIndex: 1,
        explanation:
          "Doğru orantı: y/x sabit → 6/2 = 3, yani y = 3x. x = 6 için y = 18. Ters orantı: x·z sabit → 2 × 9 = 18, yani z = 18/x. x = 6 için z = 3. Toplam: y + z = 18 + 3 = 21.",
        difficulty: "hard",
      },
      {
        id: "oran-8",
        text: "İki kardeşin yaşları oranı 3/5, yaşları toplamı 32'dir. Büyük kardeş kaç yaşındadır?",
        choices: ["12", "18", "20", "24"],
        answerIndex: 2,
        explanation:
          "Yaşlar 3k ve 5k olsun. Toplam: 3k + 5k = 8k = 32, yani k = 4. Büyük kardeş: 5 × 4 = 20 yaşında (küçük 12). Soru 'büyük' dediği için oranın büyük tarafını (5k) seçiyoruz.",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 9) GRAFİK VE TABLO
  // ────────────────────────────────────────────────
  {
    id: "grafik",
    name: "Grafik ve Tablo",
    emoji: "📊",
    color: "from-indigo-200 to-blue-100",
    questions: [
      {
        id: "grafik-1",
        text: "Bir manavın elma satışları: Pazartesi 20 kg, Salı 35 kg, Çarşamba 25 kg. Üç günde toplam kaç kg elma satılmıştır?",
        choices: ["70", "75", "80", "85"],
        answerIndex: 2,
        explanation: "Tablodaki değerleri toplarız: 20 + 35 + 25 = 80 kg.",
        difficulty: "easy",
      },
      {
        id: "grafik-2",
        text: "Grafiğe göre bir manavın elma satışları: Pazartesi 20 kg, Salı 35 kg, Çarşamba 25 kg. En çok satış ile en az satış arasındaki fark kaç kg'dır?",
        choices: ["10", "15", "20", "25"],
        answerIndex: 1,
        explanation:
          "En çok satış Salı günü: 35 kg. En az satış Pazartesi: 20 kg. Fark: 35 − 20 = 15 kg. Grafik sorularında önce en büyük ve en küçük değeri işaretlemek işi kolaylaştırır.",
        difficulty: "easy",
      },
      {
        id: "grafik-3",
        text: "Sütun grafiğine göre Ayşe'nin notları: Matematik 80, Türkçe 70, Fen 90. Üç dersin not ortalaması kaçtır?",
        choices: ["75", "78", "80", "82"],
        answerIndex: 2,
        explanation: "Ortalama = toplam / adet: (80 + 70 + 90) / 3 = 240 / 3 = 80.",
        difficulty: "easy",
      },
      {
        id: "grafik-4",
        text: "Fiyat tablosu: kalem 5 TL, silgi 3 TL, defter 10 TL. 2 kalem, 3 silgi ve 1 defter alan biri toplam kaç TL öder?",
        choices: ["27", "29", "31", "33"],
        answerIndex: 1,
        explanation:
          "Tablodan okuyup çarpalım: kalemler 2 × 5 = 10 TL, silgiler 3 × 3 = 9 TL, defter 1 × 10 = 10 TL. Toplam: 10 + 9 + 10 = 29 TL.",
        difficulty: "medium",
      },
      {
        id: "grafik-5",
        text: "Sıcaklık grafiğine göre dört şehrin sıcaklıkları: A şehri 12°C, B şehri −3°C, C şehri 7°C, D şehri 0°C. En sıcak ile en soğuk şehir arasındaki sıcaklık farkı kaç derecedir?",
        choices: ["9", "12", "15", "19"],
        answerIndex: 2,
        explanation:
          "En sıcak: A şehri 12°C. En soğuk: B şehri −3°C. Fark: 12 − (−3) = 12 + 3 = 15°C. Dikkat: negatif sayıyı çıkarmak, onu eklemek demektir.",
        difficulty: "medium",
      },
      {
        id: "grafik-6",
        text: "Bir ailenin bütçesini gösteren daire grafiğinde kira, 120°'lik dilimle gösterilmiştir. Aylık bütçe 3600 TL ise kiraya kaç TL ayrılmaktadır?",
        choices: ["900", "1000", "1200", "1500"],
        answerIndex: 2,
        explanation:
          "Daire grafiğinin tamamı 360°'dir. Kiranın payı: 120/360 = 1/3. Bütçenin 1/3'ü: 3600 / 3 = 1200 TL. Kural: dilim açısı / 360 = o kalemin oranı.",
        difficulty: "medium",
      },
      {
        id: "grafik-7",
        text: "Tabloya göre bir mağazanın satışları: Ocak 400 TL, Şubat 500 TL, Mart 700 TL. Şubat'tan Mart'a satışlar yüzde kaç artmıştır?",
        choices: ["%20", "%30", "%40", "%50"],
        answerIndex: 2,
        explanation:
          "Artış miktarı: 700 − 500 = 200 TL. Yüzde artış her zaman İLK değere bölünür: 200 / 500 = 0,40 = %40. Dikkat: 200/700 yapmak sık yapılan bir hatadır.",
        difficulty: "hard",
      },
      {
        id: "grafik-8",
        text: "Beş sayının ortalaması 24'tür. Bu sayılardan biri çıkarıldığında kalan dört sayının ortalaması 22 oluyor. Çıkarılan sayı kaçtır?",
        choices: ["28", "30", "32", "34"],
        answerIndex: 2,
        explanation:
          "Beş sayının toplamı: 5 × 24 = 120. Kalan dört sayının toplamı: 4 × 22 = 88. Çıkarılan sayı: 120 − 88 = 32. Ortalama sorularında hep toplam üzerinden düşün!",
        difficulty: "hard",
      },
    ],
  },

  // ────────────────────────────────────────────────
  // 10) TEMEL GEOMETRİ
  // ────────────────────────────────────────────────
  {
    id: "geometri",
    name: "Temel Geometri",
    emoji: "📐",
    color: "from-teal-200 to-emerald-100",
    questions: [
      {
        id: "geometri-1",
        text: "Bir üçgenin iç açılarının toplamı kaç derecedir?",
        choices: ["90", "180", "270", "360"],
        answerIndex: 1,
        explanation:
          "Her üçgenin iç açıları toplamı 180°'dir. Bu, geometrinin en temel kurallarından biridir ve üçgenin şekli ne olursa olsun değişmez. (Dörtgenlerde bu toplam 360°'dir.)",
        difficulty: "easy",
      },
      {
        id: "geometri-2",
        text: "Bir kenarı 6 cm olan karenin çevresi kaç cm'dir?",
        choices: ["12", "18", "24", "36"],
        answerIndex: 2,
        explanation:
          "Karenin 4 kenarı da eşittir. Çevre = 4 × kenar = 4 × 6 = 24 cm. (36 cevabı alan ile karıştırıldığında çıkar: alan 6 × 6 = 36 cm² olurdu.)",
        difficulty: "easy",
      },
      {
        id: "geometri-3",
        text: "Kenar uzunlukları 8 cm ve 5 cm olan dikdörtgenin alanı kaç cm²'dir?",
        choices: ["13", "26", "40", "80"],
        answerIndex: 2,
        explanation:
          "Dikdörtgenin alanı = uzun kenar × kısa kenar = 8 × 5 = 40 cm². (26 çıkarsa çevre ile karıştırılmıştır: çevre 2 × (8+5) = 26 cm olurdu.)",
        difficulty: "easy",
      },
      {
        id: "geometri-4",
        text: "Bir üçgenin iki iç açısı 65° ve 45°'dir. Üçüncü açı kaç derecedir?",
        choices: ["60", "65", "70", "80"],
        answerIndex: 2,
        explanation:
          "İç açılar toplamı 180° olduğundan: üçüncü açı = 180 − (65 + 45) = 180 − 110 = 70°.",
        difficulty: "medium",
      },
      {
        id: "geometri-5",
        text: "Alanı 49 cm² olan karenin çevresi kaç cm'dir?",
        choices: ["21", "24", "28", "32"],
        answerIndex: 2,
        explanation:
          "Karenin alanı = kenar² olduğundan kenar = √49 = 7 cm. Çevre = 4 × 7 = 28 cm. İki adımlı soru: önce alandan kenarı bul, sonra çevreyi hesapla.",
        difficulty: "medium",
      },
      {
        id: "geometri-6",
        text: "Çevresi 36 cm olan bir dikdörtgenin uzun kenarı 11 cm'dir. Kısa kenarı kaç cm'dir?",
        choices: ["5", "6", "7", "8"],
        answerIndex: 2,
        explanation:
          "Çevre = 2 × (uzun + kısa). Yani uzun + kısa = 36 / 2 = 18. Kısa kenar = 18 − 11 = 7 cm.",
        difficulty: "medium",
      },
      {
        id: "geometri-7",
        text: "Dik kenarları 6 cm ve 8 cm olan dik üçgenin hipotenüsü kaç cm'dir?",
        choices: ["9", "10", "12", "14"],
        answerIndex: 1,
        explanation:
          "Pisagor teoremi: hipotenüs² = 6² + 8² = 36 + 64 = 100. Hipotenüs = √100 = 10 cm. Bu ünlü 3-4-5 üçgeninin 2 katıdır (6-8-10); bu üçlüyü ezberlemek sınavda zaman kazandırır!",
        difficulty: "hard",
      },
      {
        id: "geometri-8",
        text: "Bir dikdörtgenin uzun kenarı, kısa kenarının 2 katıdır. Çevresi 36 cm olduğuna göre alanı kaç cm²'dir?",
        choices: ["54", "64", "72", "81"],
        answerIndex: 2,
        explanation:
          "Kısa kenara x dersek uzun kenar 2x olur. Çevre: 2(x + 2x) = 6x = 36, yani x = 6. Kenarlar 6 cm ve 12 cm. Alan = 6 × 12 = 72 cm².",
        difficulty: "hard",
      },
    ],
  },
];

/** id'den soruya hızlı erişim (yanlış defteri için kullanılıyor) */
export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  TOPICS.flatMap((t) => t.questions.map((q) => [q.id, q]))
);

/** Sorunun ait olduğu konuyu bulur */
export function topicOfQuestion(questionId: string): Topic | undefined {
  return TOPICS.find((t) => t.questions.some((q) => q.id === questionId));
}
