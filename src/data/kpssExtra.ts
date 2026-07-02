/**
 * 📚 KPSS EK SORULARI
 * -------------------
 * questions.ts içindeki 10 KPSS konusuna eklenen ilave sorular.
 * Konu id'sine göre gruplanır ve index.ts içinde ana sorularla birleşir.
 * Yeni soru eklemek için ilgili diziye şablonu kopyala
 * (şablon: questions.ts dosyasının başında).
 */

import type { Question } from "./questions";

export const KPSS_EXTRA: Record<string, Question[]> = {
  // ── TEMEL KAVRAMLAR ──
  temel: [
    {
      id: "temel-9",
      text: "Ardışık iki çift sayının toplamı 26 olduğuna göre büyük olan sayı kaçtır?",
      choices: ["12", "14", "16", "18"],
      answerIndex: 1,
      explanation:
        "Ardışık çift sayılar 2'şer artar: n ve n + 2. Toplam: 2n + 2 = 26 → 2n = 24 → n = 12. Sayılar 12 ve 14; büyük olan 14.",
      similar: "Benzer: toplamı 18 olan ardışık çift sayılar 8 ve 10'dur.",
      difficulty: "easy",
    },
    {
      id: "temel-10",
      text: "Bir tek sayı ile bir çift sayının toplamı her zaman nasıldır?",
      choices: ["Çift", "Tek", "Negatif", "Sıfır"],
      answerIndex: 1,
      explanation:
        "Tek + çift = tek. Örnekle gör: 3 + 4 = 7 (tek), 5 + 2 = 7 (tek). Toplamda sonucu tek yapan şey, toplanan tek sayıların adedidir: 1 tane tek varsa sonuç tektir.",
      similar: "Benzer: tek + tek = çift (3 + 5 = 8), çift + çift = çift.",
      difficulty: "easy",
    },
    {
      id: "temel-11",
      text: "0 (sıfır) sayısı için aşağıdakilerden hangisi doğrudur?",
      choices: ["Tek sayıdır", "Çift sayıdır", "Ne tek ne çifttir", "Pozitiftir"],
      answerIndex: 1,
      explanation:
        "0, 2'ye kalansız bölündüğü için (0 ÷ 2 = 0) çift sayıdır. Ayrıca 0 ne pozitif ne negatiftir; işaretsiz olan tek istisna sayıdır. Yani: çift ✓, işaretsiz ✓.",
      similar: "Benzer: çift sayılar ... −4, −2, 0, 2, 4 ... diye devam eder.",
      difficulty: "easy",
    },
    {
      id: "temel-12",
      text: "a bir tek sayı olduğuna göre 2a + 1 ifadesi için ne söylenebilir?",
      choices: ["Her zaman çifttir", "Her zaman tektir", "Bazen tek bazen çift", "Her zaman negatiftir"],
      answerIndex: 1,
      explanation:
        "2a, 2 ile çarpıldığı için a ne olursa olsun çifttir. Çift + 1 = tek. Yani 2a + 1 her zaman tektir. Hatta bu, tek sayıların genel yazılışıdır!",
      similar: "Benzer: 2a her zaman çift, 2a − 1 her zaman tektir.",
      difficulty: "medium",
    },
    {
      id: "temel-13",
      text: "Ardışık üç çift sayının toplamı 42 olduğuna göre en küçüğü kaçtır?",
      choices: ["10", "12", "14", "16"],
      answerIndex: 1,
      explanation:
        "Sayılar n − 2, n, n + 2 olsun (ortadaki n). Toplam 3n = 42 → n = 14. Sayılar 12, 14, 16; en küçüğü 12. Tüyo: ardışık sayıların toplamı = ortanca × adet.",
      similar: "Benzer: ardışık üç çift sayının toplamı 30 → 8, 10, 12.",
      difficulty: "medium",
    },
    {
      id: "temel-14",
      text: "x + y tek sayı olduğuna göre x · y için ne söylenebilir?",
      choices: ["Her zaman tektir", "Her zaman çifttir", "Bazen tek bazen çift", "Her zaman pozitiftir"],
      answerIndex: 1,
      explanation:
        "Toplamın tek olması için biri tek, diğeri çift olmalı (tek + çift = tek). Çarpımda ise bir tane bile çift varsa sonuç çifttir. O halde x · y her zaman çifttir.",
      similar: "Benzer: 3 + 4 = 7 (tek) ve 3 × 4 = 12 (çift).",
      difficulty: "medium",
    },
    {
      id: "temel-15",
      text: "4! + 3! işleminin sonucu kaçtır?",
      choices: ["27", "30", "36", "48"],
      answerIndex: 1,
      explanation:
        "4! = 4·3·2·1 = 24 ve 3! = 3·2·1 = 6. Toplam: 24 + 6 = 30. Faktöriyel, 1'e kadar inen çarpımdır; toplarken her birini ayrı hesapla.",
      trap: "Faktöriyellerin toplamı (4+3)! = 7! DEĞİLDİR; faktöriyel toplama dağılmaz.",
      similar: "Benzer: 3! + 2! = 6 + 2 = 8.",
      difficulty: "hard",
    },
    {
      id: "temel-16",
      text: "a ve b pozitif tam sayılardır. a · b = 36 olduğuna göre a + b'nin alabileceği en küçük değer kaçtır?",
      choices: ["12", "13", "15", "20"],
      answerIndex: 0,
      explanation:
        "Çarpımı sabit iki sayının toplamı, sayılar birbirine en YAKIN olduğunda en küçük olur. 36 = 6 × 6 → toplam 12. Karşılaştır: 4 × 9 → 13, 3 × 12 → 15, 1 × 36 → 37.",
      similar: "Benzer: çarpımı 16 olan sayıların en küçük toplamı 4 + 4 = 8'dir.",
      difficulty: "hard",
    },
  ],

  // ── SAYILAR ──
  sayilar: [
    {
      id: "sayilar-9",
      text: "|−8| kaçtır?",
      choices: ["−8", "0", "8", "16"],
      answerIndex: 2,
      explanation:
        "Mutlak değer, sayının sıfıra olan uzaklığıdır; uzaklık negatif olamaz. −8'in sıfıra uzaklığı 8 birimdir: |−8| = 8.",
      similar: "Benzer: |−15| = 15, |7| = 7.",
      difficulty: "easy",
    },
    {
      id: "sayilar-10",
      text: "(−2) × (−3) × (−1) işleminin sonucu kaçtır?",
      choices: ["−6", "6", "−5", "5"],
      answerIndex: 0,
      explanation:
        "Adım adım: (−2) × (−3) = 6 (eksi × eksi = artı). Sonra 6 × (−1) = −6. Kural: çarpımda TEK sayıda eksi varsa sonuç eksi olur (burada 3 tane eksi var).",
      similar: "Benzer: (−1) × (−1) × (−1) = −1 (üç eksi → eksi).",
      difficulty: "easy",
    },
    {
      id: "sayilar-11",
      text: "Üç basamaklı en büyük doğal sayı ile iki basamaklı en büyük doğal sayının farkı kaçtır?",
      choices: ["890", "899", "900", "990"],
      answerIndex: 2,
      explanation: "Üç basamaklı en büyük: 999. İki basamaklı en büyük: 99. Fark: 999 − 99 = 900.",
      similar: "Benzer: 99 − 9 = 90 (iki basamaklı en büyük − bir basamaklı en büyük).",
      difficulty: "easy",
    },
    {
      id: "sayilar-12",
      text: "a = −2 olduğuna göre −a² ifadesinin değeri kaçtır?",
      choices: ["4", "−4", "2", "−2"],
      answerIndex: 1,
      explanation:
        "Dikkat: −a² demek −(a²) demektir; önce kare alınır, sonra eksi konur. a² = (−2)² = 4, sonra −a² = −4. ((−a)² olsaydı cevap +4 olurdu — parantez her şeyi değiştirir!)",
      trap: "4 diyenler −a²'yi (−a)² sanıyor; üs, eksiden önce işlenir.",
      similar: "Benzer: a = −3 için −a² = −9 ama (−a)² = 9.",
      difficulty: "medium",
    },
    {
      id: "sayilar-13",
      text: "Rakamları birbirinden farklı dört basamaklı en küçük doğal sayı kaçtır?",
      choices: ["1000", "1023", "1024", "1234"],
      answerIndex: 1,
      explanation:
        "Binler basamağı 0 olamaz → en küçüğü 1. Kalan basamaklara kalan en küçük rakamlar: 0, 2, 3. Sonuç: 1023. (1000'de üç tane 0 var, rakamlar farklı olmalı.)",
      similar: "Benzer: rakamları farklı üç basamaklı en küçük sayı 102'dir.",
      difficulty: "medium",
    },
    {
      id: "sayilar-14",
      text: "x bir tam sayı ve −3 < x ≤ 2 olduğuna göre x kaç farklı değer alabilir?",
      choices: ["4", "5", "6", "7"],
      answerIndex: 1,
      explanation:
        "Sınırlara dikkat: −3 dahil DEĞİL (< işareti), 2 dahil (≤ işareti). Değerler: −2, −1, 0, 1, 2 → 5 tane. Eşitsizlik sorularında sınırların dahil olup olmadığını hep kontrol et.",
      trap: "6 diyenler −3'ü de sayıyor; '<' işareti −3'ü dışarıda bırakır.",
      similar: "Benzer: 0 ≤ x < 4 için x: 0, 1, 2, 3 → 4 değer.",
      difficulty: "medium",
    },
    {
      id: "sayilar-15",
      text: "Toplamları 100 olan iki doğal sayının çarpımı en çok kaç olabilir?",
      choices: ["2400", "2475", "2500", "2600"],
      answerIndex: 2,
      explanation:
        "Toplamı sabit iki sayının çarpımı, sayılar birbirine EŞİT (veya en yakın) olduğunda en büyük olur: 50 × 50 = 2500. Karşılaştır: 40 × 60 = 2400, 49 × 51 = 2499 — hepsi daha küçük.",
      similar: "Benzer: toplamı 10 olan sayıların en büyük çarpımı 5 × 5 = 25'tir.",
      difficulty: "hard",
    },
    {
      id: "sayilar-16",
      text: "n pozitif bir tam sayı ve 2n + 5 < 15 olduğuna göre n en çok kaç olabilir?",
      choices: ["3", "4", "5", "6"],
      answerIndex: 1,
      explanation:
        "Eşitsizliği denklem gibi çöz: 2n < 15 − 5 = 10 → n < 5. n tam sayı ve 5'ten küçük olacağından en çok 4 olabilir. Kontrol: 2·4 + 5 = 13 < 15 ✓, ama 2·5 + 5 = 15 < 15 ✗.",
      similar: "Benzer: 3n < 12 → n < 4 → n en çok 3.",
      difficulty: "hard",
    },
  ],

  // ── BÖLME VE BÖLÜNEBİLME ──
  bolme: [
    {
      id: "bolme-9",
      text: "Aşağıdaki sayılardan hangisi 10'a tam bölünür?",
      choices: ["105", "240", "302", "415"],
      answerIndex: 1,
      explanation:
        "10'a bölünebilme kuralı: son rakam 0 olmalıdır. Şıklardan sadece 240'ın son rakamı 0'dır.",
      similar: "Benzer: 730 ve 900, 10'a tam bölünür; 505 bölünmez.",
      difficulty: "easy",
    },
    {
      id: "bolme-10",
      text: "Aşağıdakilerden hangisi 36'nın böleni değildir?",
      choices: ["4", "6", "8", "9"],
      answerIndex: 2,
      explanation:
        "Tek tek dene: 36 ÷ 4 = 9 ✓, 36 ÷ 6 = 6 ✓, 36 ÷ 9 = 4 ✓, ama 36 ÷ 8 = 4,5 → tam bölünmez. Cevap 8.",
      similar: "Benzer: 24'ün bölenleri: 1, 2, 3, 4, 6, 8, 12, 24 — 5 bölen değildir.",
      difficulty: "easy",
    },
    {
      id: "bolme-11",
      text: "45 sayısı 7'ye bölündüğünde kalan kaç olur?",
      choices: ["1", "2", "3", "4"],
      answerIndex: 2,
      explanation:
        "7'nin katları: 7 × 6 = 42, 7 × 7 = 49 (geçti). Yani 45 = 7 × 6 + 3, kalan 3'tür.",
      similar: "Benzer: 30 ÷ 7 → 7 × 4 = 28, kalan 2.",
      difficulty: "easy",
    },
    {
      id: "bolme-12",
      text: "Üç basamaklı 3A5 sayısı için aşağıdakilerden hangisi A'nın değeri ne olursa olsun her zaman doğrudur?",
      choices: ["2'ye tam bölünür", "5'e tam bölünür", "10'a tam bölünür", "3'e tam bölünür"],
      answerIndex: 1,
      explanation:
        "5'e bölünebilme yalnızca SON rakama bakar: son rakam 0 veya 5 olmalı. 3A5'in son rakamı 5 olduğundan A ne olursa olsun 5'e tam bölünür. Diğer kurallar A'ya bağlı olarak değişir.",
      similar: "Benzer: 7B0 sayısı her B için hem 5'e hem 10'a bölünür.",
      difficulty: "medium",
    },
    {
      id: "bolme-13",
      text: "EBOB(18, 24) kaçtır?",
      choices: ["2", "3", "6", "12"],
      answerIndex: 2,
      explanation:
        "EBOB = ortak bölenlerin en büyüğü. 18 = 2 · 3², 24 = 2³ · 3. Ortak asal çarpanların küçük üslüleri: 2 · 3 = 6. Kontrol: 18 ÷ 6 = 3 ✓, 24 ÷ 6 = 4 ✓.",
      similar: "Benzer: EBOB(12, 20) = 4.",
      difficulty: "medium",
    },
    {
      id: "bolme-14",
      text: "EKOK(6, 8) kaçtır?",
      choices: ["12", "24", "36", "48"],
      answerIndex: 1,
      explanation:
        "EKOK = ortak katların en küçüğü. 6'nın katları: 6, 12, 18, 24... 8'in katları: 8, 16, 24... İlk ortak kat: 24. (Asal çarpanla: 6 = 2·3, 8 = 2³ → 2³·3 = 24.)",
      similar: "Benzer: EKOK(4, 10) = 20.",
      difficulty: "medium",
    },
    {
      id: "bolme-15",
      text: "İki zilden biri 12 dakikada bir, diğeri 18 dakikada bir çalıyor. Birlikte çaldıktan en az kaç dakika sonra tekrar birlikte çalarlar?",
      choices: ["24", "30", "36", "72"],
      answerIndex: 2,
      explanation:
        "'Tekrar birlikte / aynı anda' soruları EKOK ister. 12 = 2²·3, 18 = 2·3² → EKOK = 2²·3² = 36 dakika. Tüyo: 'en büyük parça' → EBOB, 'tekrar buluşma' → EKOK.",
      similar: "Benzer: 4 ve 6 dakikada bir çalan ziller 12 dakikada bir buluşur.",
      difficulty: "hard",
    },
    {
      id: "bolme-16",
      text: "Beş basamaklı 4172A sayısı 6'ya tam bölündüğüne göre A kaçtır?",
      choices: ["2", "4", "6", "8"],
      answerIndex: 1,
      explanation:
        "6'ya bölünme = hem 2'ye hem 3'e bölünme. 2 için: A çift olmalı. 3 için: 4+1+7+2+A = 14+A üçün katı olmalı → A ∈ {1, 4, 7}. Hem çift hem bu kümede olan tek değer: 4. Kontrol: 14 + 4 = 18 ✓",
      similar: "Benzer: 6'ya bölünen sayı çift olmalı VE rakam toplamı 3'ün katı olmalı.",
      difficulty: "hard",
    },
  ],

  // ── RASYONEL SAYILAR ──
  rasyonel: [
    {
      id: "rasyonel-9",
      text: "0,5 sayısı hangi kesre eşittir?",
      choices: ["1/5", "1/2", "5/100", "2/5"],
      answerIndex: 1,
      explanation:
        "0,5 = 5/10 diye okunur (virgülden sonra bir basamak → payda 10). Sadeleştirince 1/2. Yani 0,5 = yarım.",
      similar: "Benzer: 0,25 = 25/100 = 1/4.",
      difficulty: "easy",
    },
    {
      id: "rasyonel-10",
      text: "3/7 + 2/7 işleminin sonucu kaçtır?",
      choices: ["5/14", "5/7", "6/7", "1/7"],
      answerIndex: 1,
      explanation: "Paydalar aynı: paylar toplanır, payda kalır: (3 + 2)/7 = 5/7.",
      trap: "5/14 diyenler paydaları da topluyor; payda parça boyudur, aynen kalır.",
      similar: "Benzer: 1/9 + 4/9 = 5/9.",
      difficulty: "easy",
    },
    {
      id: "rasyonel-11",
      text: "1/3'ün 2 katı kaçtır?",
      choices: ["2/6", "2/3", "1/6", "3/2"],
      answerIndex: 1,
      explanation:
        "Bir kesrin katını alırken pay çarpılır: (1 × 2)/3 = 2/3. Payda değişmez çünkü dilim boyu aynı, sadece dilim sayısı arttı.",
      similar: "Benzer: 2/5'in 2 katı 4/5'tir.",
      difficulty: "easy",
    },
    {
      id: "rasyonel-12",
      text: "0,2 × 0,3 işleminin sonucu kaçtır?",
      choices: ["0,6", "0,06", "6", "0,5"],
      answerIndex: 1,
      explanation:
        "Önce virgülsüz çarp: 2 × 3 = 6. Sonra virgül say: çarpanlarda toplam 2 basamak virgülden sonra var (0,2 → 1 ve 0,3 → 1) → sonuçta virgülden sonra 2 basamak: 0,06.",
      trap: "0,6 diyenler virgül basamaklarını toplamayı unutuyor; iki ondalığın çarpımı daha da küçülür.",
      similar: "Benzer: 0,4 × 0,2 = 0,08.",
      difficulty: "medium",
    },
    {
      id: "rasyonel-13",
      text: "5/6 − 1/3 işleminin sonucu kaçtır?",
      choices: ["4/3", "2/3", "1/2", "1/3"],
      answerIndex: 2,
      explanation:
        "Paydaları eşitle: 1/3 = 2/6. Şimdi çıkar: 5/6 − 2/6 = 3/6 = 1/2 (sadeleştirildi).",
      similar: "Benzer: 3/4 − 1/2 = 3/4 − 2/4 = 1/4.",
      difficulty: "medium",
    },
    {
      id: "rasyonel-14",
      text: "Bir sayının 3/8'i 12 olduğuna göre bu sayı kaçtır?",
      choices: ["24", "32", "36", "48"],
      answerIndex: 1,
      explanation:
        "3 parçası 12 ise 1 parçası 12 ÷ 3 = 4'tür. Sayının tamamı 8 parça: 8 × 4 = 32. Kontrol: 32'nin 3/8'i = 4 × 3 = 12 ✓",
      similar: "Benzer: 2/5'i 10 olan sayı: 1 parça 5, tamamı 25.",
      difficulty: "medium",
    },
    {
      id: "rasyonel-15",
      text: "(1/2) ÷ (1/8) işleminin sonucu kaçtır?",
      choices: ["1/16", "1/4", "4", "8"],
      answerIndex: 2,
      explanation:
        "İkinci kesri ters çevir, çarp: 1/2 × 8/1 = 8/2 = 4. Mantığı: yarımın içinde kaç tane çeyreğin yarısı (1/8) var? 4 tane!",
      similar: "Benzer: (1/3) ÷ (1/6) = 1/3 × 6 = 2.",
      difficulty: "hard",
    },
    {
      id: "rasyonel-16",
      text: "a = 1/2 ve b = 1/3 olduğuna göre (a + b) / (a − b) işleminin sonucu kaçtır?",
      choices: ["1/5", "5/6", "5", "6"],
      answerIndex: 2,
      explanation:
        "Pay: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Payda: 1/2 − 1/3 = 3/6 − 2/6 = 1/6. Bölüm: (5/6) ÷ (1/6) = 5/6 × 6 = 5.",
      similar: "Benzer: (3/4) ÷ (1/4) = 3.",
      difficulty: "hard",
    },
  ],

  // ── DENKLEM ──
  denklem: [
    {
      id: "denklem-9",
      text: "4x = 28 denkleminde x kaçtır?",
      choices: ["6", "7", "8", "24"],
      answerIndex: 1,
      explanation: "Çarpan 4 karşıya bölen olarak geçer: x = 28 ÷ 4 = 7.",
      similar: "Benzer: 5x = 35 → x = 7.",
      difficulty: "easy",
    },
    {
      id: "denklem-10",
      text: "x + 9 = 9 denkleminde x kaçtır?",
      choices: ["0", "1", "9", "18"],
      answerIndex: 0,
      explanation:
        "9'a ne eklersek 9 kalır? Hiçbir şey: x = 9 − 9 = 0. Sıfır da bir çözümdür, şaşırtmasın!",
      similar: "Benzer: x − 4 = −4 → x = 0.",
      difficulty: "easy",
    },
    {
      id: "denklem-11",
      text: "x/5 = 3 denkleminde x kaçtır?",
      choices: ["8", "15", "2", "35"],
      answerIndex: 1,
      explanation: "Bölen 5 karşıya çarpan geçer: x = 3 × 5 = 15. Kontrol: 15 ÷ 5 = 3 ✓",
      similar: "Benzer: x/6 = 2 → x = 12.",
      difficulty: "easy",
    },
    {
      id: "denklem-12",
      text: "7x − 4 = 24 denkleminde x kaçtır?",
      choices: ["3", "4", "5", "7"],
      answerIndex: 1,
      explanation: "−4 karşıya +4 geçer: 7x = 28. Sonra 7'ye böl: x = 4. Kontrol: 7·4 − 4 = 24 ✓",
      similar: "Benzer: 6x − 2 = 22 → 6x = 24 → x = 4.",
      difficulty: "medium",
    },
    {
      id: "denklem-13",
      text: "3(x + 2) = 2x + 10 denkleminde x kaçtır?",
      choices: ["2", "3", "4", "5"],
      answerIndex: 2,
      explanation:
        "Parantezi dağıt: 3x + 6 = 2x + 10. x'ler sola, sayılar sağa: 3x − 2x = 10 − 6 → x = 4.",
      similar: "Benzer: 2(x + 1) = x + 5 → 2x + 2 = x + 5 → x = 3.",
      difficulty: "medium",
    },
    {
      id: "denklem-14",
      text: "x − y = 5 ve y = 3 olduğuna göre x kaçtır?",
      choices: ["2", "5", "8", "15"],
      answerIndex: 2,
      explanation:
        "y'nin değerini yerine koy: x − 3 = 5 → x = 8. İki bilinmeyenli görünse de biri verilmişse tek bilinmeyen kalır.",
      similar: "Benzer: x + y = 10, y = 4 → x = 6.",
      difficulty: "medium",
    },
    {
      id: "denklem-15",
      text: "2x + 3y = 12 ve x = 3 olduğuna göre y kaçtır?",
      choices: ["1", "2", "3", "6"],
      answerIndex: 1,
      explanation:
        "x = 3 yerine konur: 2·3 + 3y = 12 → 6 + 3y = 12 → 3y = 6 → y = 2.",
      similar: "Benzer: x + 2y = 9, x = 5 → 2y = 4 → y = 2.",
      difficulty: "hard",
    },
    {
      id: "denklem-16",
      text: "Bir sayının 4 katından 6 çıkarılırsa, aynı sayının 2 katının 4 fazlası elde ediliyor. Bu sayı kaçtır?",
      choices: ["4", "5", "6", "10"],
      answerIndex: 1,
      explanation:
        "Denkleme çevir: 4x − 6 = 2x + 4. x'ler sola: 4x − 2x = 4 + 6 → 2x = 10 → x = 5. Kontrol: 4·5 − 6 = 14 ve 2·5 + 4 = 14 ✓",
      similar: "Benzer: 3x − 2 = x + 6 → 2x = 8 → x = 4.",
      difficulty: "hard",
    },
  ],

  // ── PROBLEMLER ──
  problemler: [
    {
      id: "problemler-9",
      text: "Bir manav, kilogramı 8 TL olan elmadan 3 kg satarsa kaç TL kazanır?",
      choices: ["11", "21", "24", "32"],
      answerIndex: 2,
      explanation: "Kilogram başına 8 TL, 3 kg → 3 × 8 = 24 TL.",
      similar: "Benzer: kg'ı 5 TL'den 4 kg portakal → 20 TL.",
      difficulty: "easy",
    },
    {
      id: "problemler-10",
      text: "Bir sınıfta 14 kız ve 12 erkek öğrenci vardır. Sınıf mevcudu kaçtır?",
      choices: ["2", "24", "26", "28"],
      answerIndex: 2,
      explanation: "Toplam mevcut: 14 + 12 = 26 öğrenci.",
      similar: "Benzer: 15 kız + 13 erkek = 28 kişi.",
      difficulty: "easy",
    },
    {
      id: "problemler-11",
      text: "Günde 2 litre su içen bir kişi, bir haftada kaç litre su içer?",
      choices: ["9", "12", "14", "20"],
      answerIndex: 2,
      explanation: "Bir hafta 7 gündür: 7 × 2 = 14 litre.",
      similar: "Benzer: günde 3 bardak çay → haftada 21 bardak.",
      difficulty: "easy",
    },
    {
      id: "problemler-12",
      text: "Ali'nin parasının yarısı 30 TL olduğuna göre Ali'nin kaç TL'si vardır?",
      choices: ["15", "45", "60", "90"],
      answerIndex: 2,
      explanation:
        "Yarısı 30 ise tamamı 2 katıdır: 30 × 2 = 60 TL.",
      trap: "15 diyenler bir kez daha yarıya bölüyor; 'yarısı verilmiş, tamamı isteniyor' → çarp!",
      similar: "Benzer: üçte biri 10 TL olan para 30 TL'dir.",
      difficulty: "medium",
    },
    {
      id: "problemler-13",
      text: "Saatte 80 km hızla giden bir tren, 3 saatte kaç km yol alır?",
      choices: ["160", "240", "270", "320"],
      answerIndex: 1,
      explanation: "Yol = Hız × Zaman = 80 × 3 = 240 km.",
      similar: "Benzer: saatte 60 km ile 4 saat → 240 km.",
      difficulty: "medium",
    },
    {
      id: "problemler-14",
      text: "Bir işçi günde 120 TL kazanmaktadır. 5 günlük kazancının 100 TL'sini harcarsa geriye kaç TL'si kalır?",
      choices: ["400", "500", "520", "600"],
      answerIndex: 1,
      explanation:
        "Önce kazanç: 5 × 120 = 600 TL. Sonra harcama: 600 − 100 = 500 TL kalır.",
      similar: "Benzer: günlük 100 TL'den 3 gün çalışıp 50 TL harcayan kişide 250 TL kalır.",
      difficulty: "medium",
    },
    {
      id: "problemler-15",
      text: "Üç sayının aritmetik ortalaması 20'dir. Bu sayılardan ikisi 12 ve 26 olduğuna göre üçüncü sayı kaçtır?",
      choices: ["18", "20", "22", "24"],
      answerIndex: 2,
      explanation:
        "Ortalama 20 ise üç sayının toplamı 3 × 20 = 60'tır. Bilinen ikisinin toplamı: 12 + 26 = 38. Üçüncü sayı: 60 − 38 = 22. Ortalama sorularında hep toplama dön!",
      similar: "Benzer: ortalaması 10 olan iki sayıdan biri 6 ise diğeri 14'tür.",
      difficulty: "hard",
    },
    {
      id: "problemler-16",
      text: "Bir kumbarada 50 kuruşluk ve 1 TL'lik toplam 20 para vardır. Kumbaradaki toplam para 14 TL olduğuna göre kaç tane 1 TL'lik vardır?",
      choices: ["6", "8", "10", "12"],
      answerIndex: 1,
      explanation:
        "1 TL'liklere x dersek 50 kuruşluklar 20 − x tanedir. Para denklemi: x + 0,5(20 − x) = 14 → x + 10 − 0,5x = 14 → 0,5x = 4 → x = 8. Kontrol: 8 TL + 12 × 0,5 = 8 + 6 = 14 ✓",
      similar: "Benzer: tavuk-koyun ayak problemi de aynı mantıkla çözülür.",
      difficulty: "hard",
    },
  ],

  // ── YÜZDE, KAR-ZARAR ──
  yuzde: [
    {
      id: "yuzde-9",
      text: "%40 hangi kesre eşittir?",
      choices: ["1/4", "2/5", "4/5", "1/40"],
      answerIndex: 1,
      explanation: "%40 = 40/100. Pay ve paydayı 20'ye böl: 2/5.",
      similar: "Benzer: %60 = 3/5, %80 = 4/5.",
      difficulty: "easy",
    },
    {
      id: "yuzde-10",
      text: "300 sayısının %10'u kaçtır?",
      choices: ["3", "10", "30", "60"],
      answerIndex: 2,
      explanation: "%10 için bir sıfır at (10'a böl): 300 → 30.",
      similar: "Benzer: 450'nin %10'u 45'tir.",
      difficulty: "easy",
    },
    {
      id: "yuzde-11",
      text: "50 sayısının yüzde kaçı 25'tir?",
      choices: ["%25", "%40", "%50", "%75"],
      answerIndex: 2,
      explanation:
        "25, 50'nin yarısıdır; yarı = %50. Formülle: 25/50 = 0,50 = %50.",
      similar: "Benzer: 20'nin yüzde kaçı 5? → 5/20 = %25.",
      difficulty: "easy",
    },
    {
      id: "yuzde-12",
      text: "200 TL'lik bir ürün %15 indirimle kaç TL'ye satılır?",
      choices: ["30", "170", "185", "215"],
      answerIndex: 1,
      explanation:
        "İndirim: 200 × 15/100 = 30 TL. Satış fiyatı: 200 − 30 = 170 TL.",
      trap: "30 sadece indirim miktarıdır; soru satış fiyatını soruyor.",
      similar: "Benzer: 100 TL'ye %20 indirim → 80 TL.",
      difficulty: "medium",
    },
    {
      id: "yuzde-13",
      text: "100 TL'lik bir ürüne %18 KDV eklenirse ödenecek tutar kaç TL olur?",
      choices: ["18", "82", "108", "118"],
      answerIndex: 3,
      explanation:
        "KDV: 100 × 18/100 = 18 TL. Ödeme: 100 + 18 = 118 TL. Vergi/zam eklenir, indirim çıkarılır.",
      similar: "Benzer: 200 TL + %10 KDV = 220 TL.",
      difficulty: "medium",
    },
    {
      id: "yuzde-14",
      text: "250 öğrencili bir okulda öğrencilerin %12'si gözlüklüdür. Okulda kaç gözlüklü öğrenci vardır?",
      choices: ["25", "30", "36", "40"],
      answerIndex: 1,
      explanation:
        "250 × 12/100 = 30. Pratik: %10'u 25, %1'i 2,5 → %12 = 25 + 5 = 30.",
      similar: "Benzer: 150 kişinin %20'si = 30 kişi.",
      difficulty: "medium",
    },
    {
      id: "yuzde-15",
      text: "Bir mal %20 zararla 240 TL'ye satılmıştır. Malın alış fiyatı kaç TL'dir?",
      choices: ["192", "260", "288", "300"],
      answerIndex: 3,
      explanation:
        "%20 zarar = alış fiyatının %80'ine satmak: x × 0,80 = 240 → x = 240 / 0,8 = 300 TL. Dikkat: 240'ın %20 fazlası (288) değil — zarar, ALIŞ fiyatı üzerinden hesaplanır.",
      trap: "288 diyenler satış fiyatına %20 ekliyor; yüzde her zaman alış (ilk) fiyat üzerinden alınır.",
      similar: "Benzer: %10 zararla 90 TL'ye satılan malın alışı 100 TL'dir.",
      difficulty: "hard",
    },
    {
      id: "yuzde-16",
      text: "Bir ürüne art arda iki kez %10 zam yapılıyor. Toplam artış yüzde kaç olur?",
      choices: ["%20", "%21", "%22", "%25"],
      answerIndex: 1,
      explanation:
        "100 TL varsayalım: ilk zam → 110 TL, ikinci zam 110 üzerinden → 110 × 1,10 = 121 TL. Artış 21 TL = %21. İkinci zam büyümüş fiyata uygulandığı için %10 + %10 = %20 OLMAZ.",
      trap: "%20 diyenler yüzdeleri direkt topluyor; ardışık yüzdeler çarpılır: 1,1 × 1,1 = 1,21.",
      similar: "Benzer: art arda iki %20 zam → 1,2 × 1,2 = 1,44 → %44 artış.",
      difficulty: "hard",
    },
  ],

  // ── ORAN-ORANTI ──
  oran: [
    {
      id: "oran-9",
      text: "2/5 = 8/x eşitliğinde x kaçtır?",
      choices: ["10", "16", "20", "40"],
      answerIndex: 2,
      explanation:
        "İçler dışlar çarpımı: 2 · x = 5 · 8 → 2x = 40 → x = 20. Ya da: pay 2'den 8'e 4 katına çıkmış, payda da 4 katına: 5 × 4 = 20.",
      similar: "Benzer: 3/4 = 9/x → x = 12.",
      difficulty: "easy",
    },
    {
      id: "oran-10",
      text: "Bir kek tarifinde 2 bardak una 1 bardak süt gerekiyor. 6 bardak un için kaç bardak süt gerekir?",
      choices: ["2", "3", "4", "6"],
      answerIndex: 1,
      explanation:
        "Un 3 katına çıktı (2 → 6), süt de 3 katına çıkar: 1 × 3 = 3 bardak. Doğru orantı: biri artarsa diğeri aynı oranda artar.",
      similar: "Benzer: 3 yumurtaya 1 bardak şeker → 9 yumurtaya 3 bardak.",
      difficulty: "easy",
    },
    {
      id: "oran-11",
      text: "a/b = 1/4 ve a = 3 olduğuna göre b kaçtır?",
      choices: ["7", "12", "1", "4"],
      answerIndex: 1,
      explanation:
        "3/b = 1/4 → içler dışlar: 1 · b = 3 · 4 → b = 12. Mantığı: a, 1'in 3 katıysa b de 4'ün 3 katıdır.",
      similar: "Benzer: a/b = 2/3, a = 6 → b = 9.",
      difficulty: "easy",
    },
    {
      id: "oran-12",
      text: "Bir araç dolu depoyla 300 km yol gidebiliyor. Deposunun 1/3'ü dolu olan bu araç kaç km gidebilir?",
      choices: ["100", "150", "200", "250"],
      answerIndex: 0,
      explanation:
        "Depo ile yol doğru orantılıdır: deponun 1/3'ü → yolun da 1/3'ü: 300 ÷ 3 = 100 km.",
      similar: "Benzer: yarım depoyla 300 ÷ 2 = 150 km gidilir.",
      difficulty: "medium",
    },
    {
      id: "oran-13",
      text: "x : y = 5 : 2 ve x − y = 12 olduğuna göre x kaçtır?",
      choices: ["8", "12", "16", "20"],
      answerIndex: 3,
      explanation:
        "x = 5k, y = 2k diyelim. Fark: 5k − 2k = 3k = 12 → k = 4. O halde x = 5 × 4 = 20 (y = 8).",
      similar: "Benzer: x : y = 3 : 1 ve x − y = 8 → k = 4, x = 12.",
      difficulty: "medium",
    },
    {
      id: "oran-14",
      text: "3 özdeş musluk bir havuzu 8 saatte dolduruyor. Aynı musluklardan 4 tanesi bu havuzu kaç saatte doldurur?",
      choices: ["5", "6", "10", "12"],
      answerIndex: 1,
      explanation:
        "Musluk artarsa süre kısalır: ters orantı. Toplam iş: 3 × 8 = 24 musluk-saat. 4 musluk için: 24 ÷ 4 = 6 saat.",
      trap: "Musluk sayısıyla süreyi doğru orantılı sanmak klasik hatadır; işçi/musluk soruları ters orantıdır.",
      similar: "Benzer: 2 işçi 6 günde → 4 işçi 3 günde bitirir.",
      difficulty: "medium",
    },
    {
      id: "oran-15",
      text: "a : b = 2 : 3 ve b : c = 6 : 5 olduğuna göre a : c kaçtır?",
      choices: ["2 : 5", "4 : 5", "3 : 5", "4 : 3"],
      answerIndex: 1,
      explanation:
        "b'leri eşitle: ilk oranı 2 ile çarp → a : b = 4 : 6. Artık b = 6 ortak: a : b : c = 4 : 6 : 5. Buradan a : c = 4 : 5.",
      similar: "Benzer: a:b = 1:2, b:c = 4:3 → a:b:c = 2:4:3 → a:c = 2:3.",
      difficulty: "hard",
    },
    {
      id: "oran-16",
      text: "Bir karışımdaki su ve şurup oranı 7 : 3'tür. 40 litrelik karışımda kaç litre şurup vardır?",
      choices: ["10", "12", "21", "28"],
      answerIndex: 1,
      explanation:
        "Toplam 7 + 3 = 10 birim = 40 litre → 1 birim = 4 litre. Şurup 3 birim: 3 × 4 = 12 litre. (Su: 28 litre.)",
      similar: "Benzer: 2:3 oranlı 25 litrelik karışımda küçük olan 10 litredir.",
      difficulty: "hard",
    },
  ],

  // ── GRAFİK VE TABLO ──
  grafik: [
    {
      id: "grafik-9",
      text: "Tabloya göre okunan kitap sayıları: Ali 3, Veli 5, Ayşe 2. En çok kitap okuyan kimdir?",
      choices: ["Ali", "Veli", "Ayşe", "Eşitler"],
      answerIndex: 1,
      explanation: "Değerleri karşılaştır: 5 > 3 > 2. En büyük değer Veli'nin (5 kitap).",
      similar: "Benzer: en az okuyan Ayşe'dir (2 kitap).",
      difficulty: "easy",
    },
    {
      id: "grafik-10",
      text: "Aynı tabloya göre (Ali 3, Veli 5, Ayşe 2) üçü toplam kaç kitap okumuştur?",
      choices: ["8", "10", "12", "15"],
      answerIndex: 1,
      explanation: "Tablodaki tüm değerleri topla: 3 + 5 + 2 = 10 kitap.",
      similar: "Benzer: 4 + 6 + 5 satış → toplam 15.",
      difficulty: "easy",
    },
    {
      id: "grafik-11",
      text: "Bir sütun grafiğinde en uzun sütun neyi gösterir?",
      choices: ["En küçük değeri", "En büyük değeri", "Ortalamayı", "Toplamı"],
      answerIndex: 1,
      explanation:
        "Sütun grafiğinde sütunun boyu, değerin büyüklüğünü temsil eder: en uzun sütun = en büyük değer. Grafik okumak, boyları karşılaştırmaktır.",
      similar: "Benzer: en kısa sütun en küçük değeri gösterir.",
      difficulty: "easy",
    },
    {
      id: "grafik-12",
      text: "Dört günün sıcaklıkları 8°C, 10°C, 12°C ve 10°C olduğuna göre ortalama sıcaklık kaç derecedir?",
      choices: ["9", "10", "11", "12"],
      answerIndex: 1,
      explanation: "Ortalama = toplam ÷ adet = (8 + 10 + 12 + 10) ÷ 4 = 40 ÷ 4 = 10°C.",
      similar: "Benzer: 5, 7, 9 sayılarının ortalaması 21 ÷ 3 = 7.",
      difficulty: "medium",
    },
    {
      id: "grafik-13",
      text: "Bir daire grafiğinde 90°'lik dilim, bütünün yüzde kaçını gösterir?",
      choices: ["%20", "%25", "%30", "%50"],
      answerIndex: 1,
      explanation:
        "Dairenin tamamı 360°'dir. 90/360 = 1/4 = %25. Dilim açısını hep 360'a bölerek orana çevir.",
      similar: "Benzer: 180°'lik dilim = yarısı = %50.",
      difficulty: "medium",
    },
    {
      id: "grafik-14",
      text: "Bir mağaza pazartesi 24 ürün satmıştır. Salı günü pazartesinin yarısı kadar, çarşamba günü ise salının 3 katı ürün satmıştır. Çarşamba kaç ürün satılmıştır?",
      choices: ["12", "24", "36", "72"],
      answerIndex: 2,
      explanation:
        "Zincirleme hesap: Salı = 24 ÷ 2 = 12. Çarşamba = 12 × 3 = 36. Grafik/tablo problemlerinde her günü sırayla bul.",
      similar: "Benzer: 10 → yarısı 5 → 4 katı 20.",
      difficulty: "medium",
    },
    {
      id: "grafik-15",
      text: "Tabloya göre bir fabrikanın üretimi 2020'de 150 ton, 2021'de 180 tondur. Üretim yüzde kaç artmıştır?",
      choices: ["%15", "%20", "%25", "%30"],
      answerIndex: 1,
      explanation:
        "Artış: 180 − 150 = 30 ton. Yüzde artış İLK değere bölünür: 30/150 = 1/5 = %20.",
      trap: "30/180 yapmak sık hatadır; artış yüzdesi her zaman eski (ilk) değere bölünür.",
      similar: "Benzer: 200'den 250'ye artış → 50/200 = %25.",
      difficulty: "hard",
    },
    {
      id: "grafik-16",
      text: "Dört sayının aritmetik ortalaması 18'dir. Bu sayılara 28 sayısı eklenirse yeni ortalama kaç olur?",
      choices: ["19", "20", "21", "23"],
      answerIndex: 1,
      explanation:
        "Dört sayının toplamı: 4 × 18 = 72. Yeni toplam: 72 + 28 = 100. Yeni adet: 5. Yeni ortalama: 100 ÷ 5 = 20.",
      similar: "Benzer: ortalaması 10 olan 3 sayıya 18 eklenirse ortalama (30+18)/4 = 12 olur.",
      difficulty: "hard",
    },
  ],

  // ── TEMEL GEOMETRİ ──
  geometri: [
    {
      id: "geometri-9",
      text: "Bir karenin bir iç açısı kaç derecedir?",
      choices: ["45", "60", "90", "180"],
      answerIndex: 2,
      explanation:
        "Karenin dört köşesi de dik açıdır: 90°. (Dörtgenin iç açıları toplamı 360°; karede eşit bölüşülür: 360 ÷ 4 = 90.)",
      similar: "Benzer: dikdörtgenin de tüm açıları 90°'dir.",
      difficulty: "easy",
    },
    {
      id: "geometri-10",
      text: "Çevresi 20 cm olan karenin bir kenarı kaç cm'dir?",
      choices: ["4", "5", "10", "16"],
      answerIndex: 1,
      explanation:
        "Karenin 4 kenarı eşittir: kenar = çevre ÷ 4 = 20 ÷ 4 = 5 cm.",
      similar: "Benzer: çevresi 36 olan karenin kenarı 9 cm'dir.",
      difficulty: "easy",
    },
    {
      id: "geometri-11",
      text: "Kenar uzunlukları 7 cm ve 3 cm olan dikdörtgenin çevresi kaç cm'dir?",
      choices: ["10", "20", "21", "24"],
      answerIndex: 1,
      explanation:
        "Dikdörtgende karşılıklı kenarlar eşittir: çevre = 2 × (7 + 3) = 2 × 10 = 20 cm.",
      trap: "21 diyenler alan (7 × 3) hesaplıyor; çevre kenarların toplamıdır.",
      similar: "Benzer: 6 ve 4 cm'lik dikdörtgenin çevresi 20 cm'dir.",
      difficulty: "easy",
    },
    {
      id: "geometri-12",
      text: "Eşkenar üçgenin bir iç açısı kaç derecedir?",
      choices: ["45", "60", "90", "120"],
      answerIndex: 1,
      explanation:
        "Eşkenar üçgenin üç açısı da eşittir. İç açılar toplamı 180° olduğundan her açı 180 ÷ 3 = 60°'dir.",
      similar: "Benzer: ikizkenar dik üçgende açılar 90, 45, 45'tir.",
      difficulty: "medium",
    },
    {
      id: "geometri-13",
      text: "Bir açının ölçüsü 35° ise tümlerinin ölçüsü kaç derecedir?",
      choices: ["45", "55", "65", "145"],
      answerIndex: 1,
      explanation:
        "Tümler açılar 90°'ye tamamlanır: 90 − 35 = 55°. Ezber tüyosu: 'Tümler' = 90 (T harfi dik açı gibi), 'Bütünler' = 180.",
      trap: "145 diyenler bütünler (180'e tamamlama) hesaplıyor; tümler 90'a tamamlar.",
      similar: "Benzer: 20°'nin tümleri 70°'dir.",
      difficulty: "medium",
    },
    {
      id: "geometri-14",
      text: "Bir açının ölçüsü 110° ise bütünlerinin ölçüsü kaç derecedir?",
      choices: ["20", "50", "70", "110"],
      answerIndex: 2,
      explanation: "Bütünler açılar 180°'ye tamamlanır: 180 − 110 = 70°.",
      similar: "Benzer: 45°'nin bütünleri 135°'dir.",
      difficulty: "medium",
    },
    {
      id: "geometri-15",
      text: "Taban uzunluğu 10 cm, yüksekliği 6 cm olan üçgenin alanı kaç cm²'dir?",
      choices: ["16", "30", "60", "120"],
      answerIndex: 1,
      explanation:
        "Üçgenin alanı = (taban × yükseklik) ÷ 2 = (10 × 6) ÷ 2 = 30 cm². 2'ye bölmeyi unutma — üçgen, dikdörtgenin yarısıdır!",
      trap: "60 diyenler 2'ye bölmeyi unutuyor; üçgen alanında ÷2 şarttır.",
      similar: "Benzer: taban 8, yükseklik 5 → alan 20 cm².",
      difficulty: "hard",
    },
    {
      id: "geometri-16",
      text: "Bir küpün bir yüzünün alanı 16 cm² olduğuna göre küpün tüm yüzeyinin alanı kaç cm²'dir?",
      choices: ["64", "80", "96", "128"],
      answerIndex: 2,
      explanation:
        "Küpün 6 eş yüzü vardır: 6 × 16 = 96 cm². (İstersen kenardan git: yüz alanı 16 → kenar 4 cm; 6 × 4² = 96.)",
      similar: "Benzer: bir yüzü 9 cm² olan küpün yüzey alanı 54 cm²'dir.",
      difficulty: "hard",
    },
  ],
};
