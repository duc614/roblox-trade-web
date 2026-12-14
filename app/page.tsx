"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// Khởi tạo kết nối Supabase từ 2 biến trong file .env.local
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const SAMPLE_ITEMS = [
  { id: 1, name: "Trái Kitsune", rarity: "Mythical" },
  { id: 2, name: "Trái Leopard", rarity: "Mythical" },
  { id: 3, name: "Trái Dragon", rarity: "Mythical" },
  { id: 4, name: "Trái Dough", rarity: "Mythical" },
  { id: 5, name: "Trái Buddha", rarity: "Legendary" },
  { id: 6, name: "Gamepass 2x Mastery", rarity: "Gamepass" },
];

interface Trade {
  id: number;
  username: string;
  offering: string;
  wanting: string;
  note: string;
}

export default function Home() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [username, setUsername] = useState("");
  const [offering, setOffering] = useState(SAMPLE_ITEMS[0].name);
  const [wanting, setWanting] = useState(SAMPLE_ITEMS[1].name);
  const [note, setNote] = useState("");

  // Tải danh sách kèo từ bảng trades trên Supabase
  const fetchTrades = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("trades")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setTrades(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTrades();
  }, []);

  // Thêm kèo mới vào bảng trades trên Supabase
  const handlePostTrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return alert("Vui lòng nhập tên tài khoản Roblox của bạn!");

    const { error } = await supabase.from("trades").insert([
      {
        username: username.trim(),
        offering,
        wanting,
        note: note.trim() || "Không có ghi chú",
      },
    ]);

    if (error) {
      alert("Lỗi khi đăng bài: " + error.message);
    } else {
      setNote("");
      fetchTrades();
    }
  };

  const filteredTrades = trades.filter(
    (t) =>
      t.offering.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.wanting.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center border-b border-slate-700 pb-4 mb-8">
          <h1 className="text-2xl font-bold text-emerald-400">
            🔄 Roblox Trade Hub
          </h1>
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full">
            ● Đã kết nối Database
          </span>
        </header>

        <section className="bg-slate-800 p-6 rounded-xl mb-8 shadow-lg border border-slate-700">
          <h2 className="text-lg font-semibold mb-4">Đăng kèo trao đổi mới</h2>
          <form onSubmit={handlePostTrade} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Tên Roblox của bạn</label>
              <input
                type="text"
                placeholder="VD: NguyenVanA_RBX"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Ghi chú thêm</label>
              <input
                type="text"
                placeholder="VD: Chỉ nhận nâng cấp, nhắn tin chốt kèo..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-sm text-emerald-400 font-medium mb-1">Tôi có (Offering)</label>
              <select
                value={offering}
                onChange={(e) => setOffering(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-700 border border-slate-600"
              >
                {SAMPLE_ITEMS.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-amber-400 font-medium mb-1">Tôi muốn đổi lấy (Wanting)</label>
              <select
                value={wanting}
                onChange={(e) => setWanting(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-700 border border-slate-600"
              >
                {SAMPLE_ITEMS.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="md:col-span-2 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-2.5 rounded-lg transition cursor-pointer"
            >
              + Đăng tin trao đổi
            </button>
          </form>
        </section>

        <section>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <h2 className="text-lg font-semibold">
              Các kèo đang mở ({filteredTrades.length})
            </h2>
            <input
              type="text"
              placeholder="🔍 Tìm tên vật phẩm hoặc người chơi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-72 p-2 rounded-lg bg-slate-800 border border-slate-700 text-sm focus:outline-none focus:border-emerald-400"
            />
          </div>

          {loading ? (
            <p className="text-slate-400 text-center py-8">Đang tải danh sách kèo...</p>
          ) : filteredTrades.length === 0 ? (
            <p className="text-slate-400 text-center py-8 bg-slate-800/50 rounded-xl">
              Chưa có kèo nào phù hợp. Hãy là người đầu tiên đăng tin!
            </p>
          ) : (
            <div className="space-y-4">
              {filteredTrades.map((trade) => (
                <div
                  key={trade.id}
                  className="bg-slate-800 p-5 rounded-xl border border-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                >
                  <div>
                    <div className="text-sm text-slate-400 mb-1">
                      Người đăng: <span className="text-white font-semibold">@{trade.username}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-base">
                      <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-md font-medium">
                        Có: {trade.offering}
                      </span>
                      <span className="text-slate-400">⇄</span>
                      <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-md font-medium">
                        Cần: {trade.wanting}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mt-2">💬 {trade.note}</p>
                  </div>

                  <a
                    href={`https://www.roblox.com/search/users?keyword=${encodeURIComponent(trade.username)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap"
                  >
                    Tìm nick Roblox ↗
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}