/**
 * 🎓 DERSLER
 * ----------
 * Her konunun quiz'inden önce gösterilen mini ders içerikleri.
 * Konu id'sine göre eşleşir (hem Sıfırdan Başla hem KPSS konuları).
 *
 * Yeni ders bölümü eklemek istersen: intro'ya paragraf, rules'a kural,
 * examples'a {problem, solution} çifti, mistakes'e uyarı ekleyebilirsin.
 */

export interface WorkedExample {
  problem: string;
  solution: string;
}

export interface Lesson {
  /** Konunun sade, sohbet tadında anlatımı (paragraf paragraf) */
  intro: string[];
  /** Akılda kalması gereken temel kurallar */
  rules: string[];
  /** Çözümlü örnekler */
  examples: WorkedExample[];
  /** Sık yapılan hatalar */
  mistakes: string[];
}

export const LESSONS: Record<string, Lesson> = {
  // ═══════════ SIFIRDAN BAŞLA ═══════════

  "z-sayilar": {
    intro: [
      "Her şey saymakla başlar! Doğal sayılar, saymak için kullandığımız sayılardır: 0, 1, 2, 3, 4... Eksi işareti, kesir ya da virgül yoktur.",
      "Sayılar basamaklardan oluşur. 47 sayısında 7 'birler', 4 ise 'onlar' basamağındadır; yani 47 = 40 + 7 demektir.",
      "Bir de tek/çift ayrımı var: 2'ye tam bölünenler çift, bölünmeyenler tektir. Bunu anlamak için sayının SADECE son rakamına bakmak yeterlidir!",
    ],
    rules: [
      "Doğal sayılar 0'dan başlar: 0, 1, 2, 3, ...",
      "Son rakam 0, 2, 4, 6, 8 ise sayı ÇİFT; 1, 3, 5, 7, 9 ise TEK'tir.",
      "Basamak değeri = rakam × basamak (327'de 2'nin değeri 2 × 10 = 20).",
      "En büyük sayıyı kurarken büyük rakamlar sola, en küçüğü kurarken küçük rakamlar sola yazılır (ama en sola 0 gelemez).",
      "Ardışık sayılar birer birer artar: n, n+1, n+2 ...",
    ],
    examples: [
      {
        problem: "358 sayısında 5 rakamının basamak değeri kaçtır?",
        solution: "5, onlar basamağında → 5 × 10 = 50. (Sayı değeri sadece 5'tir, karıştırma!)",
      },
      {
        problem: "2, 9, 4 rakamlarıyla yazılabilecek en büyük üç basamaklı sayı?",
        solution: "Büyükten küçüğe sırala ve soldan yaz: 9, 4, 2 → 942.",
      },
      {
        problem: "Ardışık iki sayının toplamı 13 ise bu sayılar hangileridir?",
        solution: "n + (n+1) = 13 → 2n = 12 → n = 6. Sayılar 6 ve 7. Kontrol: 6 + 7 = 13 ✓",
      },
    ],
    mistakes: [
      "Sayı değeri ile basamak değerini karıştırmak: 47'de 4'ün sayı değeri 4, basamak değeri 40'tır.",
      "0'ı unutmak: en küçük doğal sayı 1 değil 0'dır.",
      "Tek/çift kontrolünde tüm sayıya bakmak — sadece SON rakama bakılır: 1358 çifttir çünkü 8 çifttir.",
    ],
  },

  "z-islemler": {
    intro: [
      "Dört işlem matematiğin kalbidir: toplama (+), çıkarma (−), çarpma (×), bölme (÷). Hepsi aslında sayma işleminin kısa yollarıdır.",
      "Çarpma, tekrar tekrar toplamadır: 3 × 4 = 4 + 4 + 4. Bölme ise eşit paylaştırmadır: 12 ÷ 3, '12'yi 3 eşit gruba ayır' demektir.",
      "En önemli konu İŞLEM ÖNCELİĞİ: bir ifadede önce parantez içi, sonra çarpma/bölme, en son toplama/çıkarma yapılır. Bu sırayı bilmek soruların yarısını çözer!",
    ],
    rules: [
      "İşlem sırası: 1) Parantez, 2) Çarpma ve Bölme (soldan sağa), 3) Toplama ve Çıkarma (soldan sağa).",
      "Çarpma = tekrarlı toplama (5 × 3 = 5 + 5 + 5).",
      "Bölme, çarpmanın tersidir: 42 ÷ 6 = 7 çünkü 6 × 7 = 42.",
      "Bir sayıyı 0 ile çarpmak 0 verir; 1 ile çarpmak sayıyı değiştirmez.",
      "Zor çarpımları parçala: 4 × 15 = 4 × 10 + 4 × 5 = 60.",
    ],
    examples: [
      {
        problem: "5 + 3 × 2 = ?",
        solution: "Önce çarpma: 3 × 2 = 6. Sonra toplama: 5 + 6 = 11. (16 değil!)",
      },
      {
        problem: "(5 + 3) × 2 = ?",
        solution: "Parantez önce: 5 + 3 = 8. Sonra çarpma: 8 × 2 = 16. Parantez sonucu değiştirdi!",
      },
      {
        problem: "40 − 24 ÷ 6 = ?",
        solution: "Önce bölme: 24 ÷ 6 = 4. Sonra çıkarma: 40 − 4 = 36.",
      },
    ],
    mistakes: [
      "Soldan sağa sırayla işlem yapmak: 2 + 3 × 4 işleminde önce çarpma yapılır, cevap 20 değil 14'tür.",
      "Parantez içinde de öncelik olduğunu unutmak: (2 + 3 × 2) = 8'dir, 10 değil.",
      "7 × 8 = 54 gibi çarpım tablosu kaymaları — emin değilsen parçala: 7 × 8 = 7 × 4 × 2 = 56.",
    ],
  },

  "z-negatif": {
    intro: [
      "Sıfırın altına inen sayılara negatif sayılar denir: −1, −2, −3... Kışın hava −5°C olabilir, işte o eksili dünya!",
      "En kolay benzetme para: pozitif sayılar cebindeki para, negatif sayılar borcun. 5 TL'n varken 8 TL harcarsan 3 TL borçlanırsın: 5 − 8 = −3.",
      "Sayı doğrusunda sağa gitmek büyümek, sola gitmek küçülmektir. −10, −2'den daha soldadır, yani daha KÜÇÜKTÜR — negatiflerde bu hep şaşırtır!",
    ],
    rules: [
      "Her pozitif sayı, her negatif sayıdan büyüktür (1 > −100).",
      "Negatiflerde sayı büyüdükçe değer küçülür: −8 < −3.",
      "Aynı işaretliler toplanır, işaret korunur: (−3) + (−4) = −7.",
      "Farklı işaretlilerde büyükten küçük çıkar, büyüğün işareti kalır: (−7) + 3 = −4.",
      "Eksiyi çıkarmak eklemektir: 5 − (−2) = 5 + 2 = 7.",
      "Çarpma/bölmede: aynı işaretler (+), farklı işaretler (−) verir.",
    ],
    examples: [
      {
        problem: "(−6) + 10 = ?",
        solution: "İşaretler farklı: 10 − 6 = 4, büyük olan 10 pozitif → +4. (6 TL borçluyken 10 TL bulursan 4 TL'n kalır.)",
      },
      {
        problem: "4 − (−3) = ?",
        solution: "Eksinin eksisi artı: 4 + 3 = 7.",
      },
      {
        problem: "(−2) × (−5) = ?",
        solution: "Aynı işaretlerin çarpımı pozitif: 2 × 5 = 10 → +10.",
      },
    ],
    mistakes: [
      "−1'i −6'dan küçük sanmak: sayı doğrusunda −1 daha sağdadır, yani −1 > −6.",
      "− (−x) işaretini çevirmeyi unutmak: 5 − (−2), 3 değil 7'dir.",
      "Çarpmadaki işaret kuralını toplamada kullanmak: (−3) + (−4) = −7'dir, +7 değil!",
    ],
  },

  "z-kesirler": {
    intro: [
      "Kesir, bütünün parçasıdır. Pizzayı düşün: 8 dilime bölünmüş pizzadan 3 dilim aldıysan elindeki 3/8'dir.",
      "Alttaki sayı (payda) pizzanın kaç dilime bölündüğünü, üstteki sayı (pay) senin kaç dilim aldığını söyler.",
      "Önemli bir sır: payda büyüdükçe dilimler küçülür! 1/8'lik dilim, 1/4'lük dilimden küçüktür — çünkü pizza daha çok kişiye bölünmüştür.",
    ],
    rules: [
      "Pay / Payda: pay = alınan parça, payda = toplam parça.",
      "Paydalar eşitse sadece paylar toplanır/çıkarılır: 2/7 + 3/7 = 5/7.",
      "Paydalar farklıysa önce payda eşitlenir: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.",
      "Çarpma en kolayı: pay × pay, payda × payda.",
      "Bölmede ikinci kesir ters çevrilip çarpılır.",
      "Sadeleştirme: pay ve paydayı aynı sayıya böl (4/8 = 1/2). Değer değişmez!",
      "Bir sayının kesrini bulmak: sayıyı paydaya böl, payla çarp (12'nin 2/3'ü: 12÷3=4, 4×2=8).",
    ],
    examples: [
      {
        problem: "1/4 + 2/4 = ?",
        solution: "Paydalar aynı → paylar toplanır: 3/4. Payda değişmez!",
      },
      {
        problem: "1/2 + 1/6 = ?",
        solution: "Paydaları 6'da eşitle: 1/2 = 3/6. Sonra 3/6 + 1/6 = 4/6 = 2/3 (sadeleşti).",
      },
      {
        problem: "20'nin 3/5'i kaçtır?",
        solution: "20 ÷ 5 = 4 (beşte biri), 4 × 3 = 12 (beşte üçü). Cevap: 12.",
      },
    ],
    mistakes: [
      "Kesir toplarken paydaları da toplamak: 1/3 + 1/3 = 2/3'tür, 2/6 değil!",
      "1/4'ü 1/2'den büyük sanmak: payda büyüdükçe kesir küçülür.",
      "Bölmede ters çevirmeyi unutmak: (1/2) ÷ (1/4) = 1/2 × 4 = 2'dir.",
    ],
  },

  "z-yuzde": {
    intro: [
      "Yüzde, 'her 100'de kaç' demektir. %25 = 100 parçadan 25'i. İndirim etiketlerinde, sınav sonuçlarında, her yerde karşımızda!",
      "Yüzde aslında paydası 100 olan bir kesirdir: %50 = 50/100 = 1/2. Yani '%50'si' dediğimizde 'yarısı' diyoruz.",
      "Pratik hayat sırrı: %10 bulmak için sayıyı 10'a böl (virgülü bir sola kaydır). Gerisini %10'dan türetebilirsin: %20 = %10 × 2, %5 = %10 ÷ 2.",
    ],
    rules: [
      "Bir sayının %x'i = sayı × x / 100.",
      "Sık kullanılanlar: %50 = 1/2, %25 = 1/4, %20 = 1/5, %10 = 1/10.",
      "Bütün her zaman %100'dür; kalan yüzde = 100 − verilen.",
      "%10 için sayıyı 10'a böl; %1 için 100'e böl.",
      "İndirim çıkarılır, zam/vergi eklenir.",
      "Artış yüzdesi = artış miktarı ÷ İLK değer × 100.",
    ],
    examples: [
      {
        problem: "60'ın %25'i kaçtır?",
        solution: "%25 = 1/4 → 60 ÷ 4 = 15.",
      },
      {
        problem: "80 TL'lik ürüne %10 indirim yapılırsa kaç TL öderiz?",
        solution: "İndirim: 80 ÷ 10 = 8 TL. Ödenen: 80 − 8 = 72 TL.",
      },
      {
        problem: "Bir sayının %20'si 8 ise sayı kaçtır?",
        solution: "%20 = 1/5 → sayı, 8'in 5 katıdır: 40. Kontrol: 40'ın %20'si 8 ✓",
      },
    ],
    mistakes: [
      "İndirim miktarı ile ödenecek tutarı karıştırmak — soru hangisini istiyor, dikkat!",
      "Artış yüzdesini yeni değere bölmek: her zaman İLK değere bölünür.",
      "0,3'ü %3 sanmak: ondalıktan yüzdeye geçerken 100 ile çarpılır, 0,3 = %30.",
    ],
  },

  "z-denklem": {
    intro: [
      "Denklem, içinde bilinmeyen olan bir eşitliktir. Korkutucu görünür ama aslında ilkokuldaki kutulu sorulardır: ☐ + 3 = 7. Sadece kutunun adı 'x' oldu!",
      "En güzel benzetme terazi: eşittir işaretinin iki tarafı dengededir. İki tarafa da aynı şeyi yaparsan (ekle, çıkar, çarp, böl) denge bozulmaz.",
      "Amaç hep aynı: x'i bir tarafta YALNIZ bırakmak. Etrafındaki sayıları karşı tarafa 'ters işlemle' göndeririz.",
    ],
    rules: [
      "Karşı tarafa geçen terim işlem değiştirir: +3 karşıda −3 olur, ×2 karşıda ÷2 olur.",
      "Önce toplama/çıkarma temizlenir, sonra çarpan halledilir: 2x + 1 = 9 → 2x = 8 → x = 4.",
      "x'ler bir tarafa, sayılar diğer tarafa toplanır.",
      "x + x = 2x (benzer terimler toplanır).",
      "Sonucu mutlaka yerine koyup KONTROL et — denklemin en güzel yanı, cevabını kendin test edebilirsin!",
    ],
    examples: [
      {
        problem: "x + 6 = 10",
        solution: "+6 karşıya −6 geçer: x = 10 − 6 = 4. Kontrol: 4 + 6 = 10 ✓",
      },
      {
        problem: "3x − 5 = 10",
        solution: "Önce −5'i at: 3x = 15. Sonra 3'e böl: x = 5. Kontrol: 15 − 5 = 10 ✓",
      },
      {
        problem: "2x + 3 = x + 8",
        solution: "x'ler sola, sayılar sağa: 2x − x = 8 − 3 → x = 5.",
      },
    ],
    mistakes: [
      "Karşıya geçerken işareti değiştirmeyi unutmak: x + 5 = 9'da x = 9 − 5'tir, 9 + 5 değil.",
      "2x = 10'da x'i 20 bulmak: kat verilmişse BÖLünür, çarpılmaz.",
      "Sırayı karıştırmak: 2x + 4 = 10'da önce 4 atılır (2x = 6), sonra bölünür (x = 3).",
    ],
  },

  "z-problem": {
    intro: [
      "Problemler, matematiğin hikâye halidir. Sır şu: problemi çözmek için önce ne SORULDUĞUNU anlamak gerekir — sayılara dalmadan önce son cümleyi oku!",
      "Anahtar kelimeler işlemi ele verir: 'toplam, arttı, daha aldı' → toplama; 'kaldı, azaldı, fark' → çıkarma; 'her biri, katı' → çarpma; 'eşit paylaştırıldı' → bölme.",
      "Uzun problemler küçük adımlara bölünür. Her cümleyi tek başına bir işleme çevir, panik yok — Pamuk yanında! 🐾",
    ],
    rules: [
      "1) Son cümleyi oku: ne isteniyor? 2) Verilenleri yaz. 3) Adım adım işle. 4) Cevabı kontrol et.",
      "'Her biri' gördüğünde çarpmayı, 'eşit paylaş' gördüğünde bölmeyi düşün.",
      "İki adımlı problemlerde önce ara bilgiyi bul (örn. kardeşin yaşı), sonra istenene geç.",
      "Büyük = (toplam + fark) ÷ 2, Küçük = (toplam − fark) ÷ 2 (toplam-fark problemleri).",
      "Cevabın mantıklı mı diye kontrol et: yaş −5 çıkıyorsa bir yerde hata var!",
    ],
    examples: [
      {
        problem: "Bir kutuda 24 şeker var. 3 arkadaş eşit paylaşırsa her birine kaç şeker düşer?",
        solution: "'Eşit paylaş' → bölme: 24 ÷ 3 = 8 şeker.",
      },
      {
        problem: "Ali 7 yaşında, ablası ondan 5 yaş büyük. İkisinin yaş toplamı kaç?",
        solution: "Önce abla: 7 + 5 = 12. Sonra toplam: 7 + 12 = 19. (İki adım!)",
      },
      {
        problem: "Toplamları 16, farkları 4 olan iki sayı?",
        solution: "Büyük = (16 + 4) ÷ 2 = 10, küçük = 16 − 10 = 6. Kontrol: 10 + 6 = 16 ✓, 10 − 6 = 4 ✓",
      },
    ],
    mistakes: [
      "Soruyu sonuna kadar okumamak: hesapladığın şey her zaman istenen olmayabilir!",
      "İki adımlı problemde ilk adımda durmak (erkekleri bulup kızları unutmak gibi).",
      "Sayıları görür görmez rastgele işlem yapmak — önce hangi işlem, onu düşün.",
    ],
  },

  // ═══════════ KPSS KONULARI ═══════════

  temel: {
    intro: [
      "KPSS yolculuğunun ilk durağı! Bu konu tek-çift sayılar, ardışık sayılar ve faktöriyel gibi kavramları kapsar — Sıfırdan Başla bölümünde gördüklerinin sınav versiyonu.",
      "Sınavda genelde 'a tek, b çift ise şu ifade tek mi çift mi?' tarzı sorular gelir. Sayı vermek yerine harflerle düşünmen istenir; ama sen harflere örnek sayılar vererek her zaman kontrol edebilirsin!",
    ],
    rules: [
      "tek + tek = çift, tek + çift = tek, çift + çift = çift.",
      "Çarpımda bir tane bile çift varsa sonuç ÇİFTtir; hepsi tekse sonuç tektir.",
      "Ardışık sayıların toplamı = ortanca sayı × sayı adedi.",
      "Ardışık çift/tek sayılar 2'şer artar: n, n+2, n+4.",
      "n! = n'den 1'e kadar çarpım: 4! = 4·3·2·1 = 24. Ayrıca 0! = 1'dir.",
      "Emin olamadığında harflere küçük sayılar ver ve dene (a=1, b=2 gibi).",
    ],
    examples: [
      {
        problem: "a ve b tek sayılardır. a·b + a çift midir tek midir?",
        solution: "a·b = tek·tek = tek. tek + tek = çift. Deneyelim: a=3, b=5 → 15+3 = 18 çift ✓",
      },
      {
        problem: "Ardışık beş sayının toplamı 65 ise ortanca sayı kaçtır?",
        solution: "Toplam = ortanca × 5 → ortanca = 65 ÷ 5 = 13.",
      },
      {
        problem: "5! ÷ 4! = ?",
        solution: "5! = 5 × 4! olduğundan 5 × 4! ÷ 4! = 5. Faktöriyeller sadeleşir!",
      },
    ],
    mistakes: [
      "Çarpım kurallarını toplam kurallarıyla karıştırmak: tek × tek = tek ama tek + tek = çift.",
      "Ardışık çift sayıları 1'er artan sanmak — 2'şer artarlar.",
      "(a+b)! ile a! + b!'yi aynı sanmak; faktöriyel dağılmaz.",
    ],
  },

  sayilar: {
    intro: [
      "Bu konu tam sayılar dünyasında geziyor: negatifler, mutlak değer, basamak analizi ve sayı sıralaması. Sıfırdan Başla'daki negatif sayılar dersinin üstüne kuruyoruz.",
      "KPSS'nin favori tuzağı işaretlerdir: −a² ile (−a)² farkı, negatif sayıların kuvvetleri... İşaret kurallarını sindirdiysen bu konu puan kaynağıdır!",
    ],
    rules: [
      "Mutlak değer = sıfıra uzaklık, asla negatif olmaz: |−9| = 9.",
      "−a² = −(a·a) ama (−a)² = (+a²). Parantez her şeydir!",
      "Negatif sayının çift kuvveti pozitif, tek kuvveti negatiftir.",
      "İki basamaklı 'ab' sayısının değeri 10a + b'dir (rakamlar yer değişince 10b + a).",
      "Toplamı sabit iki sayının çarpımı, sayılar eşitken en büyük olur.",
      "Çarpımı sabit iki pozitif sayının toplamı, sayılar birbirine en yakınken en küçük olur.",
    ],
    examples: [
      {
        problem: "a = −3 için a² + a³ = ?",
        solution: "a² = 9 (çift kuvvet, pozitif), a³ = −27 (tek kuvvet, negatif). Toplam: 9 − 27 = −18.",
      },
      {
        problem: "|−5| − |−2| = ?",
        solution: "5 − 2 = 3. Mutlak değerden çıkanlar hep pozitiftir, sonra normal işlem yapılır.",
      },
      {
        problem: "İki basamaklı bir sayının rakamları yer değişince sayı 18 azalıyor. Rakamlar farkı kaç?",
        solution: "(10a+b) − (10b+a) = 9(a−b) = 18 → a − b = 2.",
      },
    ],
    mistakes: [
      "−3² = 9 sanmak: üs önce işlenir, −3² = −9. Ancak (−3)² = 9'dur.",
      "Mutlak değerli ifadeyi negatif bırakmak: |x| hiçbir zaman negatif çıkmaz.",
      "Eşitsizlikte sınır değerlerin dahil olup olmadığını (< ile ≤ farkı) atlamak.",
    ],
  },

  bolme: {
    intro: [
      "Bölünebilme kuralları, uzun bölme yapmadan bir sayının başka bir sayıya tam bölünüp bölünmediğini anlama sanatıdır. Sınavın klasik konusudur ve kuralları bilene çok kolaydır!",
      "EBOB ve EKOK da burada: EBOB 'en büyük ortak bölen' (paylaştırma, kesme soruları), EKOK 'en küçük ortak kat' (buluşma, tekrar etme soruları) demektir.",
    ],
    rules: [
      "2'ye bölünme: son rakam çift. 5'e: son rakam 0 veya 5. 10'a: son rakam 0.",
      "3'e bölünme: rakamlar toplamı 3'ün katı. 9'a: rakamlar toplamı 9'un katı.",
      "4'e bölünme: son İKİ rakam 4'ün katı (veya 00).",
      "6'ya bölünme: hem 2'ye hem 3'e bölünmeli.",
      "Bölünen = Bölen × Bölüm + Kalan (ve kalan her zaman bölenden küçüktür).",
      "'En büyük parça / en az kap' → EBOB; 'tekrar birlikte / en az kaç' → EKOK.",
    ],
    examples: [
      {
        problem: "534 sayısı 3'e tam bölünür mü?",
        solution: "Rakamlar toplamı: 5 + 3 + 4 = 12. 12, 3'ün katı → evet, bölünür.",
      },
      {
        problem: "Bir sayı 9'a bölününce bölüm 7, kalan 4 oluyor. Sayı kaç?",
        solution: "Sayı = 9 × 7 + 4 = 63 + 4 = 67.",
      },
      {
        problem: "EBOB(12, 18) ve EKOK(12, 18)?",
        solution: "12 = 2²·3, 18 = 2·3². EBOB: ortak asal küçük üsler → 2·3 = 6. EKOK: tüm asallar büyük üsler → 2²·3² = 36.",
      },
    ],
    mistakes: [
      "3'e bölünmeyi son rakamla kontrol etmek — 3 için rakamların TOPLAMINA bakılır.",
      "EBOB ile EKOK sorularını karıştırmak: paylaştırma EBOB, buluşma EKOK ister.",
      "Kalanın bölenden büyük çıkmasına izin vermek: kalan her zaman bölenden küçüktür.",
    ],
  },

  rasyonel: {
    intro: [
      "Rasyonel sayılar, kesirlerin resmi adıdır: a/b şeklinde yazılabilen tüm sayılar. Ondalık gösterim (0,5 gibi) de aynı ailedendir.",
      "Sıfırdan Başla'daki kesirler dersinin üstüne şimdi dört işlemi, sıralamayı ve ondalık dönüşümleri koyuyoruz. Payda eşitlemeyi hatırlıyorsan gerisi çorap söküğü!",
    ],
    rules: [
      "Toplama/çıkarma → payda eşitle; çarpma → düz çarp; bölme → ikinciyi ters çevir çarp.",
      "Ondalıktan kesre: 0,7 = 7/10, 0,25 = 25/100 = 1/4.",
      "Ondalık çarpmada virgül sonrası basamaklar toplanır: 0,2 × 0,3 = 0,06.",
      "Payları eşit kesirlerde paydası küçük olan büyüktür.",
      "Payı ve paydası arasındaki fark 1 olan kesirlerde (7/8, 8/9 gibi) 1'e en yakın olan en büyüktür.",
      "Sadeleştirme her işlemi kolaylaştırır — önce sadeleştir, sonra işlem yap.",
    ],
    examples: [
      {
        problem: "2/3 + 1/6 = ?",
        solution: "Payda 6'da eşitle: 4/6 + 1/6 = 5/6.",
      },
      {
        problem: "0,4 × 5 = ?",
        solution: "4 × 5 = 20; bir ondalık basamak → 2,0 = 2. (0,4 = 2/5 diye de düşünebilirsin: 5'in 2/5'i = 2.)",
      },
      {
        problem: "3/5 mi 5/8 mi daha büyük?",
        solution: "Payda 40'ta eşitle: 24/40 ile 25/40 → 5/8 daha büyük (az farkla!).",
      },
    ],
    mistakes: [
      "Kesir toplarken payda toplamak (en klasik hata!).",
      "Bölmede birinci kesri ters çevirmek — her zaman İKİNCİ kesir ters döner.",
      "Ondalık çarpımda virgülü yanlış saymak: 0,2 × 0,3 = 0,6 değil 0,06.",
    ],
  },

  denklem: {
    intro: [
      "Denklem çözme artık tanıdık: x'i yalnız bırak! KPSS seviyesinde parantezli denklemler, iki tarafta x olan denklemler ve iki bilinmeyenli sistemler gelir.",
      "İki denklemli sorularda (x+y ve x−y verilmiş gibi) taraf tarafa toplama en hızlı yoldur. Panik yapma; her denklem, aynı üç adımın tekrarıdır: dağıt → topla → yalnız bırak.",
    ],
    rules: [
      "Parantez varsa önce dağıt: 3(x − 2) = 3x − 6.",
      "x'ler bir tarafa, sayılar diğer tarafa (geçerken işaret değişir).",
      "x + y ve x − y verilmişse taraf tarafa topla: 2x bulunur.",
      "Sözel ifadeyi çevir: 'sayının 3 katının 5 fazlası' = 3x + 5.",
      "Her çözümden sonra sağlama yap — 10 saniyeye mal olur, puran kurtarır!",
    ],
    examples: [
      {
        problem: "4(x − 1) = 2x + 6",
        solution: "Dağıt: 4x − 4 = 2x + 6. Topla: 2x = 10 → x = 5. Sağlama: 4·4 = 16, 10+6 = 16 ✓",
      },
      {
        problem: "x + y = 15, x − y = 5 ise x·y = ?",
        solution: "Taraf tarafa topla: 2x = 20 → x = 10, y = 5. Çarpım: 50.",
      },
      {
        problem: "Bir sayının yarısının 4 fazlası 10 ise sayı?",
        solution: "x/2 + 4 = 10 → x/2 = 6 → x = 12.",
      },
    ],
    mistakes: [
      "Parantezi dağıtırken ikinci terimi unutmak: 3(x−2) = 3x − 6'dır, 3x − 2 değil!",
      "İşaret değiştirmeden karşıya geçirmek.",
      "Sözel çeviride sırayı bozmak: '2 katının 3 fazlası' = 2x + 3; '3 fazlasının 2 katı' = 2(x + 3).",
    ],
  },

  problemler: {
    intro: [
      "KPSS'nin en çok soru çıkan alanı! Yaş, işçi, hız ve sayı problemleri... Hepsinin özü aynı: hikâyeyi denkleme çevirmek.",
      "Korkma: her problem tipinin bir 'şablonu' var. Yaş problemlerinde herkese aynı süre eklenir; işçi problemlerinde 'bir günde yapılan iş' düşünülür; hız problemlerinde yol = hız × zaman. Şablonu tanı, sayıları yerleştir!",
    ],
    rules: [
      "Yaş: t yıl sonra HERKES t yaş büyür; yaş FARKI asla değişmez.",
      "İşçi/havuz: bir günde yapılan işleri topla (1/6 + 1/12 gibi), sonucu ters çevir.",
      "Hız: Yol = Hız × Zaman. Birimlere dikkat!",
      "Sayı problemleri: bilinmeyene x de, cümleyi soldan sağa çevir.",
      "Ortalama = toplam ÷ adet; ortalama sorularında hep TOPLAM üzerinden düşün.",
      "Sonucu soruyla karşılaştır: 'kaç yıl SONRA' mı 'kaç yıl ÖNCE' mi isteniyor?",
    ],
    examples: [
      {
        problem: "Baba 36, oğlu 8 yaşında. Kaç yıl sonra baba, oğlunun 3 katı yaşta olur?",
        solution: "36 + t = 3(8 + t) → 36 + t = 24 + 3t → 12 = 2t → t = 6. Kontrol: 42 = 3 × 14 ✓",
      },
      {
        problem: "Bir işi Ali 4 günde, Ayşe 12 günde yapar. Birlikte kaç günde biter?",
        solution: "Günlük iş: 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 → 3 günde biter.",
      },
      {
        problem: "İki sayının toplamı 30, büyük küçüğün 2 katı. Sayılar?",
        solution: "x + 2x = 30 → 3x = 30 → x = 10. Sayılar 10 ve 20.",
      },
    ],
    mistakes: [
      "Yaş problemlerinde süreyi sadece bir kişiye eklemek — zaman herkes için geçer!",
      "İşçi problemlerinde günlerin ortalamasını almak (4 ve 12 gün → cevap 8 DEĞİLDİR).",
      "Soruyu yarıda bırakmak: ara sonucu bulup asıl istenene geçmeyi unutma.",
    ],
  },

  yuzde: {
    intro: [
      "Yüzde artık tanıdık — şimdi işin ticaret kısmı: kâr, zarar, indirim, zam ve KDV. KPSS bu konuyu çok sever çünkü günlük hayatın matematiğidir.",
      "Altın kural: yüzde HANGİ değerin üzerinden alınıyor? Kâr ve zarar her zaman ALIŞ fiyatı üzerinden, indirim ETİKET fiyatı üzerinden hesaplanır. Bu tek cümle soruların çoğunu çözer!",
    ],
    rules: [
      "Kâr: satış = alış × (1 + kâr%). Örn. %25 kâr → alış × 1,25.",
      "Zarar: satış = alış × (1 − zarar%). Örn. %20 zarar → alış × 0,80.",
      "İndirimli fiyat = etiket × (1 − indirim%).",
      "Satış fiyatından alışa dönerken BÖL: %25 kârla 250 TL → alış = 250 ÷ 1,25.",
      "Ardışık yüzdeler ÇARPILIR, toplanmaz: %20 zam + %20 indirim = 1,2 × 0,8 = 0,96 (net %4 kayıp).",
      "Artış oranı = fark ÷ İLK değer.",
    ],
    examples: [
      {
        problem: "80 TL'ye alınan mal %30 kârla kaça satılır?",
        solution: "80 × 1,30 = 104 TL. (Kâr: 24 TL.)",
      },
      {
        problem: "%40 indirimle 90 TL olan ürünün etiket fiyatı?",
        solution: "x × 0,60 = 90 → x = 150 TL. İndirimden geriye giderken böl!",
      },
      {
        problem: "Önce %50 zam, sonra %50 indirim yapılan 100 TL'lik ürünün son fiyatı?",
        solution: "100 × 1,5 = 150; 150 × 0,5 = 75 TL. Başa dönmedi — çünkü ikinci yüzde büyümüş fiyattan alındı!",
      },
    ],
    mistakes: [
      "Ardışık yüzdeleri toplamak: %10 + %10 zam, %20 değil %21 artıştır.",
      "Kâr yüzdesini satış fiyatından hesaplamak — kâr hep alış üzerinden.",
      "Ters soruda (satıştan alışa) çarpmak: geriye dönerken bölmek gerekir.",
    ],
  },

  oran: {
    intro: [
      "Oran, iki çokluğu karşılaştırmanın yoludur: 'kızların erkeklere oranı 3/2' gibi. Orantı ise iki oranın eşitliğidir ve KPSS'de k çarpanı tekniğiyle çözülür.",
      "İki tip orantı var: doğru orantı (biri artınca öbürü de artar: kalem sayısı-fiyat) ve ters orantı (biri artınca öbürü azalır: işçi sayısı-gün). Soru hangisi, önce ona karar ver!",
    ],
    rules: [
      "a/b = 3/5 ise a = 3k, b = 5k yaz — k'yı bul, her şeyi bul!",
      "İçler dışlar çarpımı: a/b = c/d ise a·d = b·c.",
      "Doğru orantıda bölümler sabit; ters orantıda ÇARPIMLAR sabittir.",
      "a : b : c = 2 : 3 : 5 ise toplam 10k'dır.",
      "İşçi-gün sorusu ters orantıdır: işçi × gün = sabit toplam iş.",
    ],
    examples: [
      {
        problem: "x/y = 2/7 ve x + y = 27 ise y = ?",
        solution: "x = 2k, y = 7k → 9k = 27 → k = 3 → y = 21.",
      },
      {
        problem: "5 işçi bir işi 12 günde yaparsa 10 işçi kaç günde yapar?",
        solution: "Ters orantı: 5 × 12 = 60 işçi-gün → 60 ÷ 10 = 6 gün. İşçi 2 katına çıktı, süre yarıya indi.",
      },
      {
        problem: "Bir haritada 2 cm, gerçekte 50 km ise 5 cm kaç km'dir?",
        solution: "1 cm = 25 km → 5 × 25 = 125 km.",
      },
    ],
    mistakes: [
      "Ters orantılı soruyu doğru orantıyla çözmek: işçi artınca süre AZALIR!",
      "k çarpanını unutup oranın kendisini değer sanmak: a/b = 2/3, a = 2 demek değildir.",
      "Oran sorularında hangi taraf büyük karıştırmak — 'büyük kardeş' oranın büyük sayısına karşılık gelir.",
    ],
  },

  grafik: {
    intro: [
      "Grafik ve tablo soruları aslında 'veri okuma' sorularıdır — matematiği kolay, dikkati önemlidir. Sütun grafiği karşılaştırır, daire grafiği ise bütünün paylaşımını gösterir (tam daire = 360°).",
      "Bu sorularda hız kazanmanın yolu: önce grafiğin/tablonun ne anlattığını 5 saniye izle, en büyük-en küçük değerleri işaretle, sonra soruya geç.",
    ],
    rules: [
      "Daire grafiğinde oran = dilim açısı ÷ 360.",
      "Ortalama = toplam ÷ adet; ortalamadan toplam bulunur: toplam = ortalama × adet.",
      "Artış yüzdesi = fark ÷ ilk değer × 100.",
      "Tablo sorularında satır-sütun karışmasın: parmakla takip et!",
      "Negatif değerli grafiklerde (sıcaklık) fark alırken işarete dikkat: 12 − (−3) = 15.",
    ],
    examples: [
      {
        problem: "Daire grafiğinde ulaşım 60°'lik dilim. 7200 TL bütçeden ulaşıma ne kadar gider?",
        solution: "60/360 = 1/6 → 7200 ÷ 6 = 1200 TL.",
      },
      {
        problem: "4 sınavın ortalaması 70. İlk üçü 65, 75, 60 ise dördüncü kaç?",
        solution: "Toplam: 4 × 70 = 280. İlk üç: 200. Dördüncü: 280 − 200 = 80.",
      },
      {
        problem: "Satışlar 200'den 260'a çıktı. Artış yüzde kaç?",
        solution: "Fark 60 → 60/200 = 0,30 = %30.",
      },
    ],
    mistakes: [
      "Artış yüzdesini son değere bölmek (hep ilk değere!).",
      "Daire grafiğinde yüzde ile dereceyi karıştırmak: %25 = 90°'dir.",
      "Tabloda yanlış satırdan okumak — sınavda bir satır kayma, bir puan götürür!",
    ],
  },

  geometri: {
    intro: [
      "Geometrinin temeli birkaç formül ve iki üç kuraldan ibaret: üçgenin iç açıları 180°, karenin çevresi 4 kenar, dikdörtgenin alanı en × boy... Formülleri şekil çizerek öğrenirsen asla unutmazsın!",
      "Pisagor da burada: dik üçgende dik kenarların kareleri toplamı hipotenüsün karesine eşittir. 3-4-5 üçlüsünü ezberle, sınavda defalarca karşına çıkar.",
    ],
    rules: [
      "Üçgenin iç açıları toplamı 180°, dörtgenin 360°'dir.",
      "Kare: çevre = 4a, alan = a². Dikdörtgen: çevre = 2(a+b), alan = a·b.",
      "Üçgenin alanı = (taban × yükseklik) ÷ 2.",
      "Pisagor: a² + b² = c² (c = hipotenüs, en uzun kenar). Ünlü üçlüler: 3-4-5, 6-8-10, 5-12-13.",
      "Tümler = 90°'ye, bütünler = 180°'ye tamamlar.",
      "Küpün yüzey alanı = 6a² (6 eş kare yüz).",
    ],
    examples: [
      {
        problem: "İki açısı 50° ve 60° olan üçgenin üçüncü açısı?",
        solution: "180 − (50 + 60) = 70°.",
      },
      {
        problem: "Alanı 36 cm² olan karenin çevresi?",
        solution: "Kenar = √36 = 6 → çevre = 4 × 6 = 24 cm.",
      },
      {
        problem: "Dik kenarları 5 ve 12 olan dik üçgenin hipotenüsü?",
        solution: "5² + 12² = 25 + 144 = 169 = 13². Hipotenüs 13 (ünlü 5-12-13 üçlüsü!).",
      },
    ],
    mistakes: [
      "Çevre ile alanı karıştırmak: çevre kenarların TOPLAMI, alan içinin ölçüsüdür.",
      "Üçgen alanında 2'ye bölmeyi unutmak.",
      "Tümler (90) ile bütünleri (180) karıştırmak.",
    ],
  },
};
