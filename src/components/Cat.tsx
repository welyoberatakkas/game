/**
 * 🐱 PAMUK — oyunun maskotu
 * Basit, sevimli bir SVG kedi. "mood" prop'u ile ifadesi değişir.
 */

export type CatMood = "happy" | "excited" | "sad" | "thinking" | "love" | "cool";

interface CatProps {
  mood?: CatMood;
  /** Piksel cinsinden genişlik/yükseklik */
  size?: number;
  className?: string;
}

export default function Cat({ mood = "happy", size = 96, className = "" }: CatProps) {
  return (
    <svg
      viewBox="0 0 120 110"
      width={size}
      height={(size * 110) / 120}
      className={className}
      role="img"
      aria-label="Pamuk the cat"
    >
      {/* Kulaklar */}
      <polygon points="22,38 30,6 52,26" fill="#f9c8d9" stroke="#e8a3bd" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="98,38 90,6 68,26" fill="#f9c8d9" stroke="#e8a3bd" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="29,32 33,15 45,26" fill="#fce7f0" />
      <polygon points="91,32 87,15 75,26" fill="#fce7f0" />

      {/* Yüz */}
      <ellipse cx="60" cy="62" rx="44" ry="40" fill="#fdf0f5" stroke="#e8a3bd" strokeWidth="2.5" />

      {/* Yanak allıkları */}
      <ellipse cx="30" cy="70" rx="8" ry="5" fill="#f9b8ce" opacity="0.7" />
      <ellipse cx="90" cy="70" rx="8" ry="5" fill="#f9b8ce" opacity="0.7" />

      {/* Gözler (ruh haline göre) */}
      {mood === "happy" && (
        <>
          <path d="M36 54 q6 -8 12 0" stroke="#5b4a5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M72 54 q6 -8 12 0" stroke="#5b4a5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === "excited" && (
        <>
          <path d="M34 56 l7 -7 l7 7" stroke="#5b4a5e" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 56 l7 -7 l7 7" stroke="#5b4a5e" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {mood === "sad" && (
        <>
          <circle cx="42" cy="55" r="4.5" fill="#5b4a5e" />
          <circle cx="78" cy="55" r="4.5" fill="#5b4a5e" />
          {/* Gözyaşı damlası */}
          <path d="M84 62 q4 6 0 9 q-4 -3 0 -9" fill="#a5d8f3" />
        </>
      )}
      {mood === "thinking" && (
        <>
          <circle cx="42" cy="55" r="4.5" fill="#5b4a5e" />
          <circle cx="78" cy="55" r="4.5" fill="#5b4a5e" />
          <circle cx="43.5" cy="53.5" r="1.5" fill="white" />
          <circle cx="79.5" cy="53.5" r="1.5" fill="white" />
        </>
      )}
      {mood === "love" && (
        <>
          <path
            d="M42 50 c-3 -4 -9 -2 -9 3 c0 4 5 7 9 10 c4 -3 9 -6 9 -10 c0 -5 -6 -7 -9 -3"
            fill="#f472b6"
          />
          <path
            d="M78 50 c-3 -4 -9 -2 -9 3 c0 4 5 7 9 10 c4 -3 9 -6 9 -10 c0 -5 -6 -7 -9 -3"
            fill="#f472b6"
          />
        </>
      )}
      {mood === "cool" && (
        <>
          <path d="M35 52 h14 v7 a7 7 0 0 1 -14 0 z" fill="#5b4a5e" />
          <path d="M71 52 h14 v7 a7 7 0 0 1 -14 0 z" fill="#5b4a5e" />
          <line x1="49" y1="53" x2="71" y2="53" stroke="#5b4a5e" strokeWidth="2.5" />
        </>
      )}

      {/* Burun */}
      <path d="M56 66 h8 l-4 5 z" fill="#f472b6" />

      {/* Ağız */}
      {mood === "sad" ? (
        <path d="M52 82 q8 -6 16 0" stroke="#5b4a5e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      ) : mood === "excited" || mood === "love" ? (
        <path d="M50 76 q10 10 20 0 q-10 4 -20 0" fill="#5b4a5e" stroke="#5b4a5e" strokeWidth="2" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M60 71 q-2 6 -8 5" stroke="#5b4a5e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M60 71 q2 6 8 5" stroke="#5b4a5e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Bıyıklar */}
      <g stroke="#d1a7bc" strokeWidth="2" strokeLinecap="round">
        <line x1="12" y1="62" x2="26" y2="64" />
        <line x1="12" y1="72" x2="26" y2="70" />
        <line x1="108" y1="62" x2="94" y2="64" />
        <line x1="108" y1="72" x2="94" y2="70" />
      </g>
    </svg>
  );
}
