"use client";
import { useState, useEffect } from "react";

interface RobloxProfile {
  username?: string;
  displayName?: string;
  avatarUrl?: string;
  avatar?: string;
  imageUrl?: string;
  userId?: number | string;
  id?: number | string;
}

export default function RobloxUserBadge({
  username,
  copied,
  onCopy,
}: {
  username: string;
  copied: boolean;
  onCopy: () => void;
}) {
  const [profile, setProfile] = useState<RobloxProfile | null>(null);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const cleanName = username.trim();
    if (!cleanName) return;

    let cancelled = false;
    setAvatarError(false);

    fetch(`/api/roblox-user?username=${encodeURIComponent(cleanName)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          setProfile(data);
        }
      })
      .catch(() => {
        if (!cancelled) setProfile(null);
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  const avatarSrc =
    profile?.avatarUrl || profile?.avatar || profile?.imageUrl || "";
  const userId = profile?.userId || profile?.id;
  const displayName = profile?.displayName || username;
  const profileHref = userId
    ? `https://www.roblox.com/users/${userId}/profile`
    : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(username)}`;

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 overflow-hidden text-sm font-bold text-slate-200">
          {avatarSrc && !avatarError ? (
            <img
              src={avatarSrc}
              alt={displayName}
              onError={() => setAvatarError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{(username.trim()[0] || "?").toUpperCase()}</span>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-sm font-bold text-white truncate">{displayName}</p>
          <p className="text-xs text-slate-400 truncate">@{username}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onCopy}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition cursor-pointer"
        >
          {copied ? "Đã chép" : "Copy tên"}
        </button>

        <a
          href={profileHref}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition"
        >
          Profile ↗
        </a>
      </div>
    </div>
  );
}