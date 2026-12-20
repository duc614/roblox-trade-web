import { Suspense } from "react";
import ProfileHeader from "@/components/ProfileHeader";

async function ProfileContent({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const user = {
    username: decodeURIComponent(username),
    avatar: "/Blox Fruits Website/control.jpg",
    online: true,
    tag: "55b2f7",
    joinedAt: "Aug 30, 2026",
    robloxId: "8055351765",
    stats: { total: 19, completed: 0, active: 19, rate: 0 },
  };

  return (
    <>
      <ProfileHeader user={user} />
      <div className="rounded-xl bg-[#18181b] p-5 border border-white/10 text-zinc-400 text-sm">
        Danh sách kèo của{" "}
        <span className="text-white font-semibold">{user.username}</span> sẽ
        hiển thị ở đây.
      </div>
    </>
  );
}

export default function UserProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#0f172a] p-6 max-w-6xl mx-auto space-y-6">
      <Suspense
        fallback={
          <div className="rounded-xl bg-[#18181b] p-5 border border-white/10 text-zinc-400 text-sm">
            Đang tải hồ sơ...
          </div>
        }
      >
        <ProfileContent params={params} />
      </Suspense>
    </main>
  );
}