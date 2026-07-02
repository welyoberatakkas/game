/**
 * 🐱 PAMUK — oyunun maskotu
 * Yumuşacık, kocaman gözlü bir SVG kedi. "mood" prop'u ile ifadesi değişir.
 */

export type CatMood = "happy" | "excited" | "sad" | "thinking" | "love" | "cool";

interface CatProps {
  mood?: CatMood;
  /** Piksel cinsinden genişlik */
  size?: number;
  className?: string;
}

const OUTLINE = "#eeb3cb";
const FUR = "#fffbfd";
const INK = "#5a4460";
const PINK = "#f78fb8";

export default function Cat({ mood = "happy", size = 96, className = "" }: CatProps) {
  return (
    <svg
      viewBox="0 0 120 118"
      width={size}
      height={(size * 118) / 120}
      className={className}
      role="img"
      aria-label="Pamuk kedi"
    >
      {/* Kulaklar (baş arkasında kalır, sadece uçları görünür) */}
      <path
        d="M20 54 C12 30 20 10 32 8 C42 7 48 18 52 30 Z"
        fill={FUR}
        stroke={OUTLINE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M100 54 C108 30 100 10 88 8 C78 7 72 18 68 30 Z"
        fill={FUR}
        stroke={OUTLINE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Kulak içleri */}
      <path d="M26 42 C23 28 27 17 33 15 C39 14 43 22 45 30 Z" fill="#fcd8e7" />
      <path d="M94 42 C97 28 93 17 87 15 C81 14 77 22 75 30 Z" fill="#fcd8e7" />

      {/* Fiyonk 🎀 */}
      <g transform="translate(88 12) rotate(18)">
        <path d="M0 0 C-6 -8 -16 -8 -15 0 C-16 8 -6 8 0 0 Z" fill={PINK} />
        <path d="M0 0 C6 -8 16 -8 15 0 C16 8 6 8 0 0 Z" fill={PINK} />
        <circle cx="0" cy="0" r="3.6" fill="#e26a9d" />
      </g>

      {/* Yüz */}
      <ellipse cx="60" cy="70" rx="45" ry="41" fill={FUR} stroke={OUTLINE} strokeWidth="3" />

      {/* Yanak allıkları */}
      <ellipse cx="27" cy="80" rx="8.5" ry="5.5" fill="#fac2da" opacity="0.9" />
      <ellipse cx="93" cy="80" rx="8.5" ry="5.5" fill="#fac2da" opacity="0.9" />

      {/* Gözler (ruh haline göre) */}
      {(mood === "happy" || mood === "thinking") && (
        <>
          <ellipse cx={mood === "thinking" ? 45 : 42} cy="65" rx="8" ry="9.5" fill={INK} />
          <ellipse cx={mood === "thinking" ? 81 : 78} cy="65" rx="8" ry="9.5" fill={INK} />
          <circle cx={mood === "thinking" ? 48 : 45} cy="61.5" r="3" fill="white" />
          <circle cx={mood === "thinking" ? 84 : 81} cy="61.5" r="3" fill="white" />
          <circle cx={mood === "thinking" ? 42.5 : 39.5} cy="67" r="1.6" fill="white" opacity="0.9" />
          <circle cx={mood === "thinking" ? 78.5 : 75.5} cy="67" r="1.6" fill="white" opacity="0.9" />
        </>
      )}
      {mood === "excited" && (
        <>
          <path d="M33 66 Q42 54 51 66" stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M69 66 Q78 54 87 66" stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === "love" && (
        <>
          <path
            d="M42 59 c-4 -6 -13 -3 -13 4 c0 6 8 10 13 14 c5 -4 13 -8 13 -14 c0 -7 -9 -10 -13 -4"
            fill="#f2649e"
          />
          <path
            d="M78 59 c-4 -6 -13 -3 -13 4 c0 6 8 10 13 14 c5 -4 13 -8 13 -14 c0 -7 -9 -10 -13 -4"
            fill="#f2649e"
          />
        </>
      )}
      {mood === "sad" && (
        <>
          <ellipse cx="42" cy="66" rx="7" ry="8" fill={INK} />
          <ellipse cx="78" cy="66" rx="7" ry="8" fill={INK} />
          <circle cx="44.5" cy="63" r="2.6" fill="white" />
          <circle cx="80.5" cy="63" r="2.6" fill="white" />
          {/* Üzgün kaşlar */}
          <path d="M34 54 L49 58" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          <path d="M86 54 L71 58" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          {/* Gözyaşı */}
          <path d="M86 74 q5 7 0 11 q-5 -4 0 -11" fill="#a8d8f0" />
        </>
      )}
      {mood === "cool" && (
        <g>
          <rect x="31" y="58" width="24" height="14" rx="7" fill={INK} />
          <rect x="65" y="58" width="24" height="14" rx="7" fill={INK} />
          <line x1="55" y1="62" x2="65" y2="62" stroke={INK} strokeWidth="3" />
          <circle cx="38" cy="62" r="2.2" fill="white" opacity="0.55" />
          <circle cx="72" cy="62" r="2.2" fill="white" opacity="0.55" />
        </g>
      )}

      {/* Burun: minik kalp */}
      <path
        d="M60 76 c-1.6 -2.4 -5.4 -1.2 -5.4 1.4 c0 2.4 3.4 4 5.4 5.6 c2 -1.6 5.4 -3.2 5.4 -5.6 c0 -2.6 -3.8 -3.8 -5.4 -1.4"
        fill={PINK}
      />

      {/* Ağız */}
      {mood === "sad" ? (
        <path d="M53 92 Q60 86 67 92" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      ) : mood === "excited" || mood === "love" ? (
        <path d="M51 86 Q60 96 69 86 Q60 90 51 86" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M60 84 Q57 89 52 87" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M60 84 Q63 89 68 87" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Bıyıklar */}
      <g stroke="#ecc3d6" strokeWidth="2.4" strokeLinecap="round">
        <line x1="8" y1="72" x2="22" y2="74" />
        <line x1="9" y1="82" x2="23" y2="81" />
        <line x1="112" y1="72" x2="98" y2="74" />
        <line x1="111" y1="82" x2="97" y2="81" />
      </g>

      {/* Patiler */}
      <g>
        <ellipse cx="45" cy="108" rx="10" ry="7" fill={FUR} stroke={OUTLINE} strokeWidth="2.6" />
        <ellipse cx="75" cy="108" rx="10" ry="7" fill={FUR} stroke={OUTLINE} strokeWidth="2.6" />
        <line x1="42" y1="103" x2="42" y2="108" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        <line x1="48" y1="103" x2="48" y2="108" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        <line x1="72" y1="103" x2="72" y2="108" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        <line x1="78" y1="103" x2="78" y2="108" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
