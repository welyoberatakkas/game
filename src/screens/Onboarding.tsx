/**
 * 💜 TANIŞMA EKRANI
 * Adını sorar, matematikle arasını öğrenir, sıfırdan başlayacağımızı
 * anlatır ve minik bir "seni seviyorum" sürpriziyle biter.
 */

import { useState } from "react";
import Cat from "../components/Cat";
import { Confetti, PrimaryButton } from "../components/ui";
import { INTRO_LOVE, SIGNATURE } from "../data/loveNotes";
import type { Confidence } from "../lib/storage";

const CONFIDENCE_OPTIONS: { value: Confidence; label: string; desc: string }[] = [
  {
    value: "yeni",
    label: "🌱 Hiç hatırlamıyorum",
    desc: "Sıfırdan başlayacağız, tam bize göre!",
  },
  {
    value: "biraz",
    label: "🌷 Biraz hatırlıyorum",
    desc: "Temelleri tazeleyip hızlanacağız.",
  },
  {
    value: "iyi",
    label: "🌟 Fena değilim",
    desc: "Yine de temelden geçmek sağlam olur.",
  },
];

export default function Onboarding({
  onFinish,
}: {
  onFinish: (name: string, confidence: Confidence) => void;
}) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [confidence, setConfidence] = useState<Confidence | null>(null);

  const trimmed = name.trim();

  return (
    <div className="anim-slide-up flex min-h-[80vh] flex-col justify-center py-6">
      {/* Adım 0: Merhaba */}
      {step === 0 && (
        <div className="text-center">
          <div className="anim-float inline-block">
            <Cat mood="happy" size={150} />
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-purple-700">Miyav! Ben Pamuk! 🐾</h1>
          <p className="mx-auto mt-3 max-w-xs text-sm font-medium leading-relaxed text-purple-500">
            KPSS matematik yolculuğunda senin can yoldaşınım. Birlikte öğrenecek, birlikte
            eğleneceğiz!
          </p>
          <div className="mt-8">
            <PrimaryButton onClick={() => setStep(1)}>Tanışalım! 💜</PrimaryButton>
          </div>
        </div>
      )}

      {/* Adım 1: İsim */}
      {step === 1 && (
        <div className="text-center">
          <Cat mood="thinking" size={110} className="mx-auto" />
          <h2 className="mt-3 text-2xl font-extrabold text-purple-700">Adın ne güzellik?</h2>
          <p className="mt-1 text-sm text-purple-400">Sana adınla seslenmek istiyorum miyav.</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && trimmed && setStep(2)}
            placeholder="Adını yaz..."
            autoFocus
            maxLength={20}
            className="mt-6 w-full rounded-2xl border-2 border-purple-200 bg-white px-5 py-4 text-center text-lg font-bold text-purple-700 shadow-md outline-none transition placeholder:font-medium placeholder:text-purple-200 focus:border-pink-400"
          />
          <div className="mt-6">
            <PrimaryButton onClick={() => trimmed && setStep(2)} className={trimmed ? "" : "opacity-40"}>
              Devam →
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* Adım 2: Özgüven */}
      {step === 2 && (
        <div>
          <div className="text-center">
            <Cat mood="happy" size={100} className="mx-auto" />
            <h2 className="mt-2 text-2xl font-extrabold text-purple-700">
              {trimmed}, matematikle aran nasıl?
            </h2>
            <p className="mt-1 text-sm text-purple-400">Dürüst ol, burada yargı yok! 🐾</p>
          </div>
          <div className="mt-6 grid gap-3">
            {CONFIDENCE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  setConfidence(opt.value);
                  setStep(3);
                }}
                className="rounded-3xl bg-white/90 p-4 text-left shadow-md transition hover:shadow-lg active:scale-[0.98]"
              >
                <div className="font-extrabold text-purple-700">{opt.label}</div>
                <div className="text-sm text-purple-400">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Adım 3: Sıfırdan başlıyoruz sözü */}
      {step === 3 && (
        <div className="text-center">
          <Cat mood="excited" size={110} className="mx-auto" />
          <h2 className="mt-3 text-2xl font-extrabold text-purple-700">Planımız hazır! 📚</h2>
          <div className="mx-auto mt-4 max-w-sm rounded-3xl bg-white/90 p-5 text-left shadow-md">
            <ul className="space-y-3 text-sm font-medium leading-relaxed text-purple-600">
              <li>🌱 <b>Sıfırdan başlıyoruz</b> — hiçbir şey bilmediğini varsayıyoruz, hiçbir şey ayıp değil!</li>
              <li>📖 Her konuda <b>önce mini ders</b>, sonra sorular geliyor.</li>
              <li>🎚️ Sorular sana göre ayarlanıyor: zorlanırsan kolaylaşır, parladıkça zorlaşır.</li>
              <li>💗 Yanlışlar ceza değil; tekrar kutusuna girer, birlikte hallederiz.</li>
            </ul>
          </div>
          <div className="mt-6">
            <PrimaryButton onClick={() => setStep(4)}>Anlaştık! 🐾</PrimaryButton>
          </div>
        </div>
      )}

      {/* Adım 4: Seni seviyorum 💜 */}
      {step === 4 && (
        <div className="text-center">
          <Confetti />
          <Cat mood="love" size={130} className="anim-float mx-auto" />
          <h2 className="mt-3 text-2xl font-extrabold text-purple-700">
            Sana bir mesaj var, {trimmed} 💌
          </h2>
          <div className="mx-auto mt-4 max-w-sm rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 p-6 text-left shadow-md">
            {INTRO_LOVE.map((line, i) => (
              <p
                key={i}
                className="anim-slide-up mb-3 text-sm font-medium leading-relaxed text-purple-700 last:mb-0"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                {line}
              </p>
            ))}
            <p className="anim-slide-up mt-4 text-right text-sm font-bold text-pink-500" style={{ animationDelay: `${INTRO_LOVE.length * 0.4}s` }}>
              {SIGNATURE}
            </p>
          </div>
          <div className="mt-6">
            <PrimaryButton onClick={() => confidence && onFinish(trimmed, confidence)}>
              Hadi başlayalım! 💜
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* Adım göstergesi */}
      <div className="mt-8 flex justify-center gap-1.5">
        {[0, 1, 2, 3, 4].map((s) => (
          <span
            key={s}
            className={`h-2 rounded-full transition-all ${s === step ? "w-6 bg-purple-400" : "w-2 bg-purple-200"}`}
          />
        ))}
      </div>
    </div>
  );
}
