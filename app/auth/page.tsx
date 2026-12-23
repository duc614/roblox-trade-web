"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [robloxId, setRobloxId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isSignUp) {
        const cleanUsername = username.trim();
        if (!cleanUsername) {
          setMessage("Vui lòng nhập tên người dùng (username).");
          setLoading(false);
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        if (data.user) {
          const { error: profileError } = await supabase.from("profiles").insert({
            id: data.user.id,
            username: cleanUsername,
            roblox_id: robloxId.trim() || null,
          });
          if (profileError) throw profileError;
          if (!data.session) {
  setMessage(
    "Đăng ký thành công! Vui lòng mở email (cả mục Spam) và bấm nút Xác nhận Email trước khi đăng nhập."
  );
  return;
}

          setMessage("Đăng ký thành công! Đang chuyển tới hồ sơ...");
          router.push(`/user/${encodeURIComponent(cleanUsername)}`);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
       if (error) {
  if (error.message.includes("Email not confirmed")) {
    throw new Error(
      "Email của bạn chưa được xác minh. Vui lòng kiểm tra hộp thư (hoặc mục Spam) và bấm link xác nhận!"
    );
  }
  throw error;
}

        const { data: profile } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", data.user.id)
          .single();

        if (profile?.username) {
          router.push(`/user/${encodeURIComponent(profile.username)}`);
        } else {
          router.push("/");
        }
      }
    } catch (err: any) {
      setMessage(err.message || "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl">
        <h1 className="text-2xl font-bold mb-1">
          {isSignUp ? "Tạo tài khoản" : "Đăng nhập"}
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          Lưu hồ sơ giao dịch và thống kê kèo Roblox của bạn
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <>
              <div>
                <label className="block text-sm text-slate-300 mb-1">
                  Username (hiển thị trên web)
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="vd: BloxMaster99"
                  className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">
                  Roblox ID (không bắt buộc)
                </label>
                <input
                  type="text"
                  value={robloxId}
                  onChange={(e) => setRobloxId(e.target.value)}
                  placeholder="vd: 123456789"
                  className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm text-slate-300 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ban@email.com"
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Mật khẩu</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tối thiểu 6 ký tự"
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          {message && (
            <p className="text-sm text-amber-400 bg-amber-950/40 border border-amber-800/50 rounded-lg px-3 py-2">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 py-2.5 text-sm font-semibold transition"
          >
            {loading ? "Đang xử lý..." : isSignUp ? "Đăng ký" : "Đăng nhập"}
          </button>
        </form>

        <button
          onClick={() => {
            setIsSignUp(!isSignUp);
            setMessage("");
          }}
          className="mt-4 w-full text-center text-sm text-slate-400 hover:text-white transition"
        >
          {isSignUp
            ? "Đã có tài khoản? Đăng nhập"
            : "Chưa có tài khoản? Đăng ký ngay"}
        </button>
      </div>
    </div>
  );
}