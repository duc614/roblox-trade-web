"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

type Message = {
  id: string;
  sender_username: string;
  receiver_username: string | null;
  content: string;
  created_at: string;
};

export default function ChatBox({
  currentUsername,
  targetUsername = null, // truyền tên người chơi khác nếu muốn chat riêng
}: {
  currentUsername: string;
  targetUsername?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const [avatars, setAvatars] = useState<Record<string, string>>({});

  useEffect(() => {
    const usernames = Array.from(
      new Set(messages.map((m) => m.sender_username))
    ).filter((u) => u && !avatars[u] && u !== currentUsername);

    if (usernames.length === 0) return;

    usernames.forEach(async (username) => {
      try {
        const res = await fetch(
          `/api/roblox-user?username=${encodeURIComponent(username)}`
        );
        if (!res.ok) return;
        const data = await res.json();
        const url = data.avatarUrl || data.avatar || data.imageUrl;
        if (url) {
          setAvatars((prev) => ({ ...prev, [username]: url }));
        }
      } catch {
        // Bỏ qua nếu không lấy được ảnh
      }
    });
  }, [messages, currentUsername]);

  // Tải tin nhắn cũ
  // Tải tin nhắn cũ
  useEffect(() => {
    const loadMessages = async () => {
      let query = supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: true })
        .limit(50);

      if (targetUsername) {
        query = query.or(
          `and(sender_username.eq.${currentUsername},receiver_username.eq.${targetUsername}),and(sender_username.eq.${targetUsername},receiver_username.eq.${currentUsername})`
        );
      } else {
        query = query.is("receiver_username", null);
      }

      const { data } = await query;
      if (data) setMessages(data);
    };

    loadMessages();

    // Lắng nghe tin nhắn mới realtime
    const channel = supabase
      .channel(`chat-${targetUsername ?? "global"}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          const newMsg = payload.new as Message;
          const isMatch = targetUsername
            ? (newMsg.sender_username === currentUsername &&
                newMsg.receiver_username === targetUsername) ||
              (newMsg.sender_username === targetUsername &&
                newMsg.receiver_username === currentUsername)
            : newMsg.receiver_username === null;

          if (isMatch) {
           setMessages((prev) =>
  prev.some((m) => m.id === newMsg.id) ? prev : [...prev, newMsg]
);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUsername, targetUsername]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = text.trim();
    if (!content) return;

    setText("");

    const { data, error } = await supabase
      .from("messages")
      .insert({
        sender_username: currentUsername,
        receiver_username: targetUsername,
        content,
      })
      .select()
      .single();

    if (error) {
      console.error("Lỗi gửi tin nhắn:", error.message, error.details, error.hint, error.code);
      alert("Không gửi được tin nhắn: " + error.message);
      setText(content);
      return;
    }

    if (data) {
      setMessages((prev) =>
        prev.some((m) => m.id === data.id) ? prev : [...prev, data]
      );
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg"
        >
          💬 {targetUsername ? `Chat với ${targetUsername}` : "Chat cộng đồng"}
        </button>
      ) : (
        <div className="w-80 h-96 rounded-2xl bg-slate-900/95 border border-cyan-500/30 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-2.5 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between">
            <span className="text-sm font-bold text-cyan-300">
              {targetUsername ? `💬 ${targetUsername}` : "💬 Chat trao đổi"}
            </span>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-white text-sm"
            >
              ✕
            </button>
          </div>

          {/* Danh sách tin nhắn */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.length === 0 ? (
              <p className="text-slate-500 text-center text-xs mt-8">
                Chưa có tin nhắn nào. Hãy bắt đầu trò chuyện!
              </p>
            ) : (
              messages.map((m) => {
                const isMe = m.sender_username === currentUsername;
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                  >
                    {!isMe ? (
  <Link
    href={`/user/${encodeURIComponent(m.sender_username)}`}
    className="flex items-center gap-1.5 mb-1 group w-fit"
    title={`Xem hồ sơ của ${m.sender_username}`}
  >
    {avatars[m.sender_username] ? (
  <img
    src={avatars[m.sender_username]}
    alt={m.sender_username}
    className="w-5 h-5 rounded-full object-cover border border-white/10 group-hover:border-emerald-400 transition"
  />
) : (
  <span className="w-5 h-5 rounded-full bg-slate-700 border border-white/10 text-[10px] font-bold text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-black transition">
    {m.sender_username.charAt(0).toUpperCase()}
  </span>
)}
    <span className="text-[11px] text-slate-400 group-hover:text-emerald-400 group-hover:underline transition">
      {m.sender_username}
    </span>
  </Link>
) : (
  <span className="text-[10px] text-slate-400 mb-0.5">Bạn</span>
)}
                    <div
                      className={`px-3 py-1.5 rounded-xl max-w-[85%] break-words ${
                        isMe
                          ? "bg-emerald-500 text-slate-950 font-medium"
                          : "bg-slate-800 text-slate-100"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={bottomRef} />
          </div>

          {/* Ô nhập tin nhắn */}
          <form
            onSubmit={handleSend}
            className="p-2 border-t border-slate-700 flex gap-2"
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Nhập tin nhắn..."
              className="flex-1 px-3 py-1.5 rounded-lg bg-slate-800 text-white text-sm outline-none focus:ring-1 focus:ring-cyan-400"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm"
            >
              Gửi
            </button>
          </form>
        </div>
      )}
    </div>
  );
}