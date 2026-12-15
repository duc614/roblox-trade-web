"use client";
import { useEffect, useState } from "react";

interface RobloxProfile {
  found: boolean;
  id?: number;
  username?: string;
  displayName?: string;
  avatarUrl?: string;
  profileUrl?: string;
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

  useEffect(() => {
    let active = true;
    fetch(`/api/roblox-user?username=${encodeURIComponent(username)}`)
      .then((res) => res.json())
      .then((data) => {
        if (active) setProfile(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [username]);

  const profileLink =
    profile?.found && profile.profileUrl
      ? profile.profileUrl
      : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(username)}`;

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-3 min-w-0">
        {profile?.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={username}
            className="w-10 h-10 rounded-full bg-slate-800 border border-emerald-500/40 object-cover shrink-0"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-emerald-400 shrink-0">
            {username?.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-white truncate">
              {profile?.displayName || username}
            </p>
            {profile?.found && (
              <span
                title="Đã xác minh tài khoản Roblox"
                className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold shrink-0"
              >
                ✓ Real
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 truncate">@{username}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onCopy}
          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition cursor-pointer"
        >
          {copied ? "✓ Đã chép" : "Copy tên"}
        </button>

        <a
          href={profileLink}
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