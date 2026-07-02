# 🐱 KPSS Kedili Macera

Sevimli kedi maskotu **Pamuk** eşliğinde KPSS matematik çalışmak için hazırlanmış,
tamamen tarayıcıda çalışan quiz-RPG tarzı bir eğitim oyunu. 💜

Sunucu yok, giriş yok, veritabanı yok — tüm ilerleme `localStorage`'da saklanır.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu (http://localhost:5173)
npm run build    # üretim derlemesi (dist/)
npm run preview  # derlenen halini önizle
```

## Özellikler

- 🌸 **10 KPSS matematik konusu**, her konuda 8 soru (toplam 80 soru), adım adım Türkçe açıklamalarla
- 💗 **Can sistemi** — her quiz 5 canla başlar, yanlış cevap bir can götürür
- ⚡ **XP, puan, seviye** — her 100 XP'de seviye atlanır
- 🔥 **Kombo** — üst üste doğrularda bonus XP
- ☀️ **Günlük görev** — her gün 10 karışık soru, bitirene bonus XP ve seri (streak)
- 📖 **Yanlış defteri** — yanlış yapılan sorular kaydedilir, tekrar çözülünce defterden düşer
- 📈 **İlerleme ekranı** — konu bazlı başarı, doğruluk, en iyi kombo ve sıfırlama butonu
- 🐾 **Pamuk** her ekranda: selamlar, kutlar, teselli eder, ders anlatır

## Soru eklemek

Tüm sorular `src/data/questions.ts` dosyasında düz bir dizi olarak durur.
Dosyanın başındaki şablonu kopyalayıp ilgili konunun `questions` dizisine
yenilerini ekleyebilirsin. Pamuk'un mesajları da `src/data/catMessages.ts`
içinde — oraya da yeni mesajlar ekleyebilirsin.

## Teknik

- React 18 + TypeScript + Vite
- Tailwind CSS v4 (başka harici paket yok)
- Mobil öncelikli, tamamen duyarlı tasarım
