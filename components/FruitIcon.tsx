"use client";
import { useState, useEffect, useRef } from "react";
import { TradeItem } from "../data/items";

export default function FruitIcon({
  item,
  size = "md",
}: {
  item: TradeItem;
  size?: "sm" | "md" | "lg" | "decor";
}) {
  const [imgError, setImgError] = useState(false);
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);
  const triedAltExtRef = useRef(false);

  const isDecor = size === "decor";

  const sizeClass = isDecor
    ? "w-44 h-44 text-7xl"
    : size === "sm"
    ? "w-8 h-8 text-base"
    : size === "lg"
    ? "w-14 h-14 text-2xl"
    : "w-11 h-11 text-xl";

  useEffect(() => {
    if (!item.image) return;
    triedAltExtRef.current = false;
    setImgError(false);
    setTransparentSrc(null);

    const img = new Image();
    img.crossOrigin = "anonymous";

    const processImage = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Tự động biến các điểm màu trắng tinh (nền JPG) thành trong suốt
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (r > 240 && g > 240 && b > 240) {
          data[i + 3] = 0;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setTransparentSrc(canvas.toDataURL("image/png"));
    };

    img.onload = processImage;
    img.onerror = () => {
      // Tự động thử đuôi còn lại (.png <-> .jpg) nếu không tìm thấy file gốc
      if (!triedAltExtRef.current) {
        triedAltExtRef.current = true;
        if (item.image.endsWith(".png")) {
          img.src = item.image.replace(".png", ".jpg");
          return;
        }
        if (item.image.endsWith(".jpg")) {
          img.src = item.image.replace(".jpg", ".png");
          return;
        }
      }
      setImgError(true);
    };

    img.src = item.image;
  }, [item.image]);

  return (
    <div
      className={
        isDecor
          ? `${sizeClass} flex items-center justify-center shrink-0 select-none`
          : `${sizeClass} rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0 overflow-hidden shadow-inner`
      }
    >
      {transparentSrc && !imgError ? (
        <img
          src={transparentSrc}
          alt={item.name}
          className={isDecor ? "w-full h-full object-contain drop-shadow-2xl" : "w-full h-full object-contain p-1"}
        />
      ) : (
        <span>{item.emoji}</span>
      )}
    </div>
  );
}