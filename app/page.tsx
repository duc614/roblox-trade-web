"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { ROBLOX_ITEMS, getItemMeta } from "../data/items";

// Khởi tạo kết nối Supabase từ 2 biến trong file .env.local
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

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
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [rarityFilter, setRarityFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const [username, setUsername] = useState("");
  const [offering, setOffering] = useState(ROBLOX_ITEMS[0].name);
  const [wanting, setWanting] = useState(ROBLOX_ITEMS[2].name);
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
    if (!username.trim()) {
      return alert("Vui lòng nhập tên tài khoản Roblox của bạn!");
    }

    setSubmitting(true);
    const { error } = await supabase.from("trades").insert([
      {
        username: username.trim(),
        offering,
        wanting,
        note: note.trim() || "Không có ghi chú",
      },
    ]);
    setSubmitting(false);

    if (error) {
      alert("Lỗi khi đăng bài: " + error.message);
    } else {
      setNote("");
      fetchTrades();
    }
  };

  const handleCopyUsername = (id: number, name: string) => {
    navigator.clipboard.writeText(name);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredTrades = trades.filter((t) => {
    const matchesSearch =
      t.offering.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.wanting.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.username.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;
    if (rarityFilter === "ALL") return true;

    const offerRarity = getItemMeta(t.offering).rarity;
    const wantRarity = getItemMeta(t.wanting).rarity;
    return offerRarity === rarityFilter || wantRarity === rarityFilter;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header cố định trên cùng */}
      <header className="border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <svg
                className="w-6 h-6 text-slate-950"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                Roblox <span className="text-emerald-400">Trade Hub</span>
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                Sàn trao đổi vật phẩm nhanh & minh bạch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{trades.length} kèo đang mở</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Khung đăng kèo mới */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-5 bg-emerald-400 rounded-full" />
              Đăng kèo trao đổi mới
            </h2>
            <span className="text-xs text-slate-400">
              Nhập đúng tên trong game để người khác dễ tìm
            </span>
          </div>

          <form onSubmit={handlePostTrade} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Tên Roblox của bạn *
                </label>
                <input
                  type="text"
                  placeholder="VD: NguyenVanA_RBX"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Ghi chú thêm
                </label>
                <input
                  type="text"
                  placeholder="VD: Chỉ nhận nâng cấp, nhắn tin chốt kèo..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
                />
              </div>
            </div>

            {/* Chọn vật phẩm + Nút đảo chiều */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-end">
              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/25">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-emerald-400">
                    Tôi có (Offering)
                  </label>
                  <span className="text-[11px] font-medium text-emerald-300/80">
                    Value: ~{getItemMeta(offering).value}
                  </span>
                </div>
                <select
                  value={offering}
                  onChange={(e) => setOffering(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                >
                  {ROBLOX_ITEMS.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name} ({item.rarity} • {item.value})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                title="Đảo chiều 2 vật phẩm"
                onClick={() => {
                  const temp = offering;
                  setOffering(wanting);
                  setWanting(temp);
                }}
                className="mx-auto md:mb-2 w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition active:scale-95 cursor-pointer"
              >
                ⇄
              </button>

              <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/25">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-amber-400">
                    Tôi muốn đổi lấy (Wanting)
                  </label>
                  <span className="text-[11px] font-medium text-amber-300/80">
                    Value: ~{getItemMeta(wanting).value}
                  </span>
                </div>
                <select
                  value={wanting}
                  onChange={(e) => setWanting(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                >
                  {ROBLOX_ITEMS.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name} ({item.rarity} • {item.value})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition active:scale-[0.99] cursor-pointer"
            >
              {submitting ? "Đang đăng kèo..." : "+ Đăng tin trao đổi"}
            </button>
          </form>
        </section>

        {/* Danh sách các kèo đang mở */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">
                Các kèo đang mở ({filteredTrades.length})
              </h2>
              {/* Bộ lọc nhanh theo độ hiếm */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {["ALL", "Mythical", "Legendary", "Gamepass"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRarityFilter(tab)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                      rarityFilter === tab
                        ? "bg-emerald-500 text-slate-950 font-semibold"
                        : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 border border-slate-700/80"
                    }`}
                  >
                    {tab === "ALL" ? "Tất cả" : tab}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              placeholder="🔍 Tìm tên vật phẩm hoặc người chơi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-72 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
            />
          </div>

          {loading ? (
            <div className="text-slate-400 text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800/60">
              Đang tải danh sách kèo...
            </div>
          ) : filteredTrades.length === 0 ? (
            <div className="text-slate-400 text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800/60">
              Chưa có kèo nào phù hợp. Hãy thử đổi bộ lọc hoặc là người đầu tiên đăng tin!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTrades.map((trade) => {
                const offerMeta = getItemMeta(trade.offering);
                const wantMeta = getItemMeta(trade.wanting);

                return (
                  <div
                    key={trade.id}
                    className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition flex flex-col justify-between gap-4"
                  >
                    {/* Thông tin người đăng + nút thao tác */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-emerald-400 shrink-0">
                          {trade.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white truncate">
                            @{trade.username}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Đang tìm kèo
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyUsername(trade.id, trade.username)
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition cursor-pointer"
                        >
                          {copiedId === trade.id ? "✓ Đã chép" : "Copy tên"}
                        </button>

                        <a
                          href={`https://www.roblox.com/search/users?keyword=${encodeURIComponent(
                            trade.username
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition"
                        >
                          Tìm nick ↗
                        </a>
                      </div>
                    </div>

                    {/* Khung Offering -> Wanting */}
                    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800/80">
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase font-semibold text-emerald-400 block mb-0.5">
                          Có
                        </span>
                        <p className="text-sm font-bold text-white truncate">
                          {trade.offering}
                        </p>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 text-[10px] rounded border ${offerMeta.badgeColor}`}
                        >
                          {offerMeta.rarity} • {offerMeta.value}
                        </span>
                      </div>

                      <div className="px-2 text-slate-500 font-bold">➔</div>

                      <div className="min-w-0 text-right">
                        <span className="text-[10px] uppercase font-semibold text-amber-400 block mb-0.5">
                          Cần
                        </span>
                        <p className="text-sm font-bold text-white truncate">
                          {trade.wanting}
                        </p>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 text-[10px] rounded border ${wantMeta.badgeColor}`}
                        >
                          {wantMeta.rarity} • {wantMeta.value}
                        </span>
                      </div>
                    </div>

                    {/* Ghi chú */}
                    {trade.note && trade.note !== "Không có ghi chú" && (
                      <p className="text-xs text-slate-300 bg-slate-800/50 px-3 py-2 rounded-lg border-l-2 border-emerald-500">
                        💬 {trade.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}