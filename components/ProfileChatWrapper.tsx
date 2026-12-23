"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import ChatBox from "@/components/ChatBox";

export default function ProfileChatWrapper({
  targetUsername,
}: {
  targetUsername: string;
}) {
  const [currentUsername, setCurrentUsername] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      // 1. Thử lấy từ Supabase Auth trước
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Thử lấy username từ bảng profiles hoặc metadata
        const { data: profile } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", user.id)
          .single();

        if (profile?.username) {
          setCurrentUsername(profile.username);
          return;
        }
        const metaName =
          user.user_metadata?.username ||
          user.user_metadata?.name ||
          user.email?.split("@")[0];
        if (metaName) {
          setCurrentUsername(metaName);
          return;
        }
      }

      // 2. Nếu không dùng Supabase Auth, thử dò localStorage
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        try {
          const parsed = JSON.parse(raw);
          if (parsed?.username) {
            setCurrentUsername(parsed.username);
            return;
          }
        } catch {
          if (key.toLowerCase().includes("user")) {
            setCurrentUsername(raw);
            return;
          }
        }
      }
    };

    loadUser();
  }, []);

  if (!currentUsername || currentUsername === targetUsername) return null;

  return (
    <ChatBox
      currentUsername={currentUsername}
      targetUsername={targetUsername}
    />
  );
}