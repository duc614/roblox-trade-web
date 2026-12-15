import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username")?.trim();

  if (!username) {
    return NextResponse.json({ error: "Thiếu username" }, { status: 400 });
  }

  try {
    // 1. Lấy User ID và Display Name từ Username Roblox
    const userRes = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usernames: [username],
        excludeBannedUsers: true,
      }),
      next: { revalidate: 3600 }, // Cache 1 tiếng cho nhanh
    });

    const userData = await userRes.json();
    const user = userData?.data?.[0];

    if (!user) {
      return NextResponse.json({ found: false });
    }

    // 2. Lấy ảnh Avatar Headshot từ User ID
    const thumbRes = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=true`,
      { next: { revalidate: 3600 } }
    );
    const thumbData = await thumbRes.json();
    const avatarUrl = thumbData?.data?.[0]?.imageUrl || null;

    return NextResponse.json({
      found: true,
      id: user.id,
      username: user.name,
      displayName: user.displayName,
      avatarUrl,
      profileUrl: `https://www.roblox.com/users/${user.id}/profile`,
    });
  } catch {
    return NextResponse.json({ found: false }, { status: 500 });
  }
}