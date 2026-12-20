"use client";

import { useEffect, useState } from "react";

const avatarCache = new Map<string, string>();

export default function RobloxAvatar({
  username,
  className = "w-9 h-9 rounded-full object-cover border border-white/10 shrink-0",
}: {
  username: string;
  className?: string;
}) {
  const key = username.trim().toLowerCase();
  const [src, setSrc] = useState<string>(() => avatarCache.get(key) || "");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const clean = username.trim();
    if (!clean) return;

    const cached = avatarCache.get(clean.toLowerCase());
    if (cached) {
      setSrc(cached);
      setFailed(false);
      return;
    }

    let cancelled = false;
    setFailed(false);

    fetch(`/api/roblox-user?username=${encodeURIComponent(clean)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const url =
          data.avatarUrl ||
          data.avatar ||
          data.imageUrl ||
          data.headshotUrl ||
          data.avatar_url ||
          "";
        if (url) {
          avatarCache.set(clean.toLowerCase(), url);
          setSrc(url);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  if (!src || failed) {
    return (
      <div className="w-9 h-9 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-white shrink-0">
        {username.slice(0, 1).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={username}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}