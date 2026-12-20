"use client";
import { useState, useEffect, useMemo } from "react";
import { TradeItem } from "../data/items";

function buildCandidates(rawImage?: string): string[] {
  if (!rawImage) return [];

  const trimmed = rawImage.trim();
  const list: string[] = [];

  const pushUnique = (url: string) => {
    if (url && !list.includes(url)) {
      list.push(url);
    }
  };

  // Chuẩn hóa đường dẫn bắt đầu bằng /
  const normalized = trimmed.startsWith("/") || trimmed.startsWith("http")
    ? trimmed
    : `/fruits/${trimmed}`;

  pushUnique(normalized);
  pushUnique(encodeURI(normalized));

  // Thử đổi qua lại giữa .jpg và .png
  const swapExt = (path: string) => {
    if (/\.jpg$/i.test(path)) return path.replace(/\.jpg$/i, ".png");
    if (/\.png$/i.test(path)) return path.replace(/\.png$/i, ".jpg");
    return null;
  };

  const alt1 = swapExt(normalized);
  if (alt1) {
    pushUnique(alt1);
    pushUnique(encodeURI(alt1));
  }

  return list;
}

export default function FruitIcon({
  item,
  size = "md",
}: {
  item: TradeItem;
  size?: "sm" | "md" | "lg" | "decor";
}) {
  const candidates = useMemo(() => buildCandidates(item.image), [item.image]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [item.name, item.image]);

  const isDecor = size === "decor";

  const sizeClass = isDecor
    ? "w-44 h-44 text-7xl"
    : size === "sm"
    ? "w-8 h-8 text-base"
    : size === "lg"
    ? "w-14 h-14 text-2xl"
    : "w-11 h-11 text-xl";

  const currentSrc = candidates[idx];

  return (
    <div
      className={
        isDecor
          ? `${sizeClass} flex items-center justify-center shrink-0 select-none`
          : `${sizeClass} rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0 overflow-hidden shadow-inner`
      }
    >
      {currentSrc ? (
        <img
  src={currentSrc ? encodeURI(currentSrc) : ""}
  alt={item.name}
  onError={() => {
    if (idx + 1 < candidates.length) {
      setIdx((prev) => prev + 1);
    }
  }}
          className={
            isDecor
              ? "w-full h-full object-contain drop-shadow-2xl"
              : "w-full h-full object-cover rounded-lg"
          }
        />
      ) : (
        <span>{item.emoji}</span>
      )}
    </div>
  );
}