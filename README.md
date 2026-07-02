# 🐱 KPSS Kedili Macera

Sevimli kedi maskotu **Pamuk** eşliğinde, sıfırdan başlayarak KPSS matematiğe
hazırlanmak için yapılmış, tamamen tarayıcıda çalışan quiz-RPG tarzı bir
öğrenme oyunu. 💜

Sunucu yok, giriş yok, veritabanı yok — tüm ilerleme `localStorage`'da saklanır.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu (http://localhost:5173)
npm run build    # üretim derlemesi (dist/)
npm run preview  # derlenen halini önizle
```

## Nasıl çalışıyor?

- 💜 **Tanışma**: İsim sorar, matematikle arasını öğrenir ve küçük bir sürpriz
  mesajla başlar. Mesajları `src/data/loveNotes.ts` içinden kendine göre düzenle!
- 🌱 **Önce öğren, sonra çöz**: Her konuda mini ders (sade anlatım, kurallar,
  çözümlü örnekler, sık hatalar) → ardından sorular.
- 🗺️ **Öğrenme yolu**: 7 "Sıfırdan Başla" konusu + 10 KPSS konusu sırayla
  kilit açarak ilerler.
- 🎚️ **Uyarlanabilir zorluk**: Sorular kolay başlar; 3 doğru üst üste →
  zorlaşır, yanlışta → kolaylaşır.
- 💗 **Cezasız can sistemi**: Canlar biterse Pamuk yeniler; öğrenme asla
  cezalandırılmaz.
- 🔁 **Aralıklı tekrar**: Yanlışlar tekrar kutusuna düşer; 1 → 2 → 4 gün
  aralıklarla geri gelir, üç kez doğru bilinince "öğrenildi" sayılır.
- 📌 **Zayıf konu önerisi**: Çok yanlış yapılan konular ana sayfada
  "bugün şunu tekrar edelim" olarak önerilir.
- ☀️ **Günlük görev**: Her gün 10 karışık soru, bonus XP ve seri (streak).
- ⭐ XP, puan, seviye (her 100 XP), kombo, yıldızlar ve ilerleme ekranı.

## İçerik

- 17 konu × mini ders (anlatım + kurallar + 3 çözümlü örnek + sık hatalar)
- 265 soru; her soruda 4 şık, kolay/orta/zor etiketi, adım adım Türkçe açıklama,
  çoğunda "benzer örnek" ve "sık düşülen tuzak" notu

## İçerik eklemek / düzenlemek

| Ne | Nerede |
| --- | --- |
| Sıfırdan Başla soruları | `src/data/zeroTopics.ts` |
| KPSS ana soruları | `src/data/questions.ts` |
| KPSS ek soruları | `src/data/kpssExtra.ts` |
| Dersler | `src/data/lessons.ts` |
| Pamuk'un mesajları | `src/data/catMessages.ts` |
| 💌 Ona özel mesajlar | `src/data/loveNotes.ts` |

Soru şablonu `src/data/questions.ts` dosyasının başındadır — kopyala,
doldur, ilgili diziye ekle, bitti!

## Teknik

- React 18 + TypeScript + Vite
- Tailwind CSS v4 (başka harici paket yok)
- Mobil öncelikli, tamamen duyarlı tasarım
