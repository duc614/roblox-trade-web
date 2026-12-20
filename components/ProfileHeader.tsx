"use client";

interface ProfileHeaderProps {
  user: {
    username: string;
    avatar: string;
    online: boolean;
    tag: string;
    joinedAt: string;
    robloxId: string;
    stats: {
      total: number;
      completed: number;
      active: number;
      rate: number;
    };
  };
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  const copyId = () => {
    navigator.clipboard?.writeText(String(user.robloxId));
    alert(`Đã copy Roblox ID: ${user.robloxId}`);
  };

  return (
    <section className="rounded-xl bg-[#18181b] p-5 text-white border border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.username}
            className="h-16 w-16 rounded-full object-cover border border-white/10"
          />
          <div>
            <h1 className="text-xl font-bold">{user.username}</h1>
            <p className="text-sm text-zinc-400">
              {user.online ? "Online" : "Offline"} • #{user.tag} • Joined {user.joinedAt}
            </p>
            <button
              onClick={copyId}
              className="mt-2 rounded bg-zinc-800 hover:bg-zinc-700 px-3 py-1 text-xs transition"
            >
              Roblox ID: {user.robloxId}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <Stat label="Total Trades" value={user.stats.total} color="text-sky-400" />
          <Stat label="Completed" value={user.stats.completed} color="text-emerald-400" />
          <Stat label="Active" value={user.stats.active} color="text-amber-400" />
          <Stat label="Success Rate" value={`${user.stats.rate}%`} color="text-purple-400" />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="rounded-lg bg-zinc-900 px-4 py-2.5">
      <div className={`text-lg font-bold ${color}`}>{value}</div>
      <div className="text-xs text-zinc-400">{label}</div>
    </div>
  );
}