import Link from "next/link";
import ProfileChatWrapper from "@/components/ProfileChatWrapper";
import ChatBox from "@/components/ChatBox";
import { Suspense } from "react";
import { createClient } from "@supabase/supabase-js";
import ProfileHeader from "@/components/ProfileHeader";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function ProfileContent({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const decodedUsername = decodeURIComponent(username);

  // 1. Lấy thông tin hồ sơ thật từ bảng profiles
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", decodedUsername)
    .single();

  // 2. Lấy danh sách kèo thật của user này từ bảng trades
  const { data: trades } = await supabase
    .from("trades")
    .select("*")
    .eq("username", decodedUsername)
    .order("created_at", { ascending: false });

  const tradeList = trades ?? [];
  const totalTrades = tradeList.length;
  const activeTrades = tradeList.length;
  const completedTrades = 0;

  const joinedDate = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Chưa rõ";

  const user = {
    username: decodedUsername,
    avatar: "/Blox Fruits Website/control.jpg",
    online: true,
    tag: profile?.id ? profile.id.slice(0, 6) : "member",
    joinedAt: joinedDate,
    robloxId: profile?.roblox_id || "Chưa cập nhật",
    stats: {
      total: totalTrades,
      completed: completedTrades,
      active: activeTrades,
      rate: totalTrades > 0 ? Math.round((completedTrades / totalTrades) * 100) : 0,
    },
  };

  return (
    <>
      <div className="mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-800 hover:bg-slate-700 px-3.5 py-2 text-sm text-slate-200 transition"
        >
          ← Về trang trao đổi
        </Link>
      </div>

      <ProfileHeader user={user} />

      <div className="rounded-xl bg-[#18181b] p-5 border border-white/10 mt-4">
        <h3 className="text-white font-semibold mb-3">
          Danh sách kèo của {user.username} ({tradeList.length})
        </h3>

        {tradeList.length === 0 ? (
          <p className="text-slate-400 text-sm">
            Người dùng này chưa đăng kèo trao đổi nào.
          </p>
        ) : (
          <div className="space-y-3">
            {tradeList.map((trade: any) => (
              <div
                key={trade.id}
                className="rounded-lg bg-slate-900 border border-slate-800 p-4 text-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <span className="text-emerald-400 font-medium">Có: </span>
                    <span className="text-slate-200">{trade.offering}</span>
                  </div>
                  <div>
                    <span className="text-amber-400 font-medium">Muốn đổi: </span>
                    <span className="text-slate-200">{trade.wanting}</span>
                  </div>
                </div>
                {trade.note && (
                  <p className="text-slate-400 text-xs mt-2">
                    Ghi chú: {trade.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    <ProfileChatWrapper targetUsername={user.username} />
  </>
);
}

export default function UserProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#0f172a] p-6 max-w-6xl mx-auto">
      <Suspense
        fallback={
          <div className="rounded-xl bg-[#18181b] p-5 border border-white/10 text-slate-300">
            Đang tải hồ sơ...
          </div>
        }
      >
        <ProfileContent params={params} />
      </Suspense>
    </main>
  );
}