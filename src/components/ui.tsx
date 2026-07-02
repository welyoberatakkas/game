/**
 * 🧩 Ortak küçük arayüz parçaları
 */

import { useMemo } from "react";
import Cat, { type CatMood } from "./Cat";
import { levelFromXp, xpIntoLevel, XP_PER_LEVEL } from "../lib/storage";

export const MAX_HEARTS = 5;

export function Hearts({ count, shake }: { count: number; shake: boolean }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} can`}>
      {Array.from({ length: MAX_HEARTS }, (_, i) => (
        <span
          key={i}
          className={`text-lg ${i === count && shake ? "anim-heart-lost" : ""} ${
            i < count ? "" : "opacity-30 grayscale"
          }`}
        >
          💗
        </span>
      ))}
    </div>
  );
}

export function XpBar({ xp }: { xp: number }) {
  const into = xpIntoLevel(xp);
  const pct = (into / XP_PER_LEVEL) * 100;
  return (
    <div className="flex items-center gap-2">
      <span className="rounded-full bg-purple-500 px-2 py-0.5 text-xs font-bold text-white shadow-sm">
        Sv {levelFromXp(xp)}
      </span>
      <div className="h-3 w-20 overflow-hidden rounded-full bg-purple-100 sm:w-32">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-purple-500">
        {into}/{XP_PER_LEVEL}
      </span>
    </div>
  );
}

/** Pamuk'un konuşma balonu */
export function CatBubble({
  mood,
  message,
  small,
}: {
  mood: CatMood;
  message: string;
  small?: boolean;
}) {
  return (
    <div className="anim-pop flex items-start gap-2">
      <div className="shrink-0">
        <Cat mood={mood} size={small ? 60 : 76} />
      </div>
      <div className="bubble-tail relative mt-2 rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm font-medium text-purple-900 shadow-md">
        {message}
      </div>
    </div>
  );
}

/** Kutlama konfetisi */
export function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        emoji: ["🎉", "💜", "🌸", "⭐", "🐾", "💖"][i % 6],
        size: 14 + Math.random() * 14,
      })),
    []
  );
  return (
    <>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, fontSize: p.size }}
        >
          {p.emoji}
        </span>
      ))}
    </>
  );
}

export function BackButton({ onClick, label = "Geri" }: { onClick: () => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      className="mb-4 flex items-center gap-1 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-purple-600 shadow-sm transition hover:bg-white active:scale-95"
    >
      ← {label}
    </button>
  );
}

export function PrimaryButton({
  onClick,
  children,
  className = "",
}: {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:shadow-xl active:scale-[0.98] ${className}`}
    >
      {children}
    </button>
  );
}

export function SoftButton({
  onClick,
  children,
  className = "",
}: {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl bg-white/90 py-3 font-bold text-purple-600 shadow-md transition hover:shadow-lg active:scale-[0.98] ${className}`}
    >
      {children}
    </button>
  );
}
