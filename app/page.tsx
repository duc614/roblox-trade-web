"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { ROBLOX_ITEMS, getItemMeta, calculateTotalValue } from "../data/items";
import RobloxUserBadge from "../components/RobloxUserBadge";
import FruitIcon from "../components/FruitIcon";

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
  created_at: string;
  discord_verified?: boolean;
  discord_username?: string | null;
}

const MAX_SLOTS = 4;
type VerifiedDiscord = {
  id: string;
  username: string;
  globalName: string;
  avatarUrl: string | null;
};

function DiscordVerifiedBadge({ username }: { username?: string | null }) {
  return (
    <span
      title={username ? `Đã xác minh Discord (@${username})` : "Đã xác minh Discord"}
      className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 border border-sky-400/40 px-2 py-0.5 text-[11px] font-semibold text-sky-300 shrink-0"
    >
      <svg
        className="w-3.5 h-3.5 text-sky-400 shrink-0"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
          clipRule="evenodd"
        />
      </svg>
      <span>{username ? `@${username}` : "Đã xác minh"}</span>
    </span>
  );
}

function readVerifiedDiscordCookie(): VerifiedDiscord | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith("verified_discord="));
  if (!match) return null;
  try {
    const raw = decodeURIComponent(match.split("=").slice(1).join("="));
    return JSON.parse(raw) as VerifiedDiscord;
  } catch {
    return null;
  }
}
function getBloxFruitRarityCard(rarity?: string) {
  switch (rarity) {
    case "Mythical":
      return "border-rose-500/70 bg-gradient-to-br from-rose-950/75 via-red-950/40 to-slate-900 shadow-[0_0_16px_rgba(244,63,94,0.22)]";
    case "Legendary":
      return "border-fuchsia-500/70 bg-gradient-to-br from-fuchsia-950/70 via-purple-950/40 to-slate-900 shadow-[0_0_14px_rgba(217,70,239,0.18)]";
    case "Rare":
      return "border-sky-400/70 bg-gradient-to-br from-sky-950/65 to-slate-900";
    case "Uncommon":
      return "border-emerald-400/70 bg-gradient-to-br from-emerald-950/65 to-slate-900";
    case "Gamepass":
      return "border-amber-400/80 bg-gradient-to-br from-amber-950/75 via-yellow-950/40 to-slate-900 shadow-[0_0_16px_rgba(251,191,36,0.22)]";
    default:
      return "border-slate-700/80 bg-slate-900/85";
  }
}
export default function Home() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [rarityFilter, setRarityFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [verifiedDiscord, setVerifiedDiscord] = useState<VerifiedDiscord | null>(null);
const OFFER_TTL_MS = 60 * 60 * 1000; // 1 tiếng
  const [now, setNow] = useState<number>(0);
  const [currentUser, setCurrentUser] = useState<{ id: string; username: string } | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", user.id)
        .single();

      if (profile?.username) {
        setCurrentUser({ id: user.id, username: profile.username });
        setUsername(profile.username);
      }
    };
    loadUser();
  }, []);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    setVerifiedDiscord(readVerifiedDiscordCookie());

    const params = new URLSearchParams(window.location.search);
    if (params.get("discord_linked") === "1" || params.get("discord_error")) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  // Danh sách vật phẩm tối đa 4 món mỗi bên
  const [username, setUsername] = useState("");
  const [offeringItems, setOfferingItems] = useState<string[]>(["Trái Kitsune"]);
  const [wantingItems, setWantingItems] = useState<string[]>(["Trái Dragon"]);
  const [note, setNote] = useState("");

  // State cho bảng chọn trái (Picker Modal)
  const [pickerSide, setPickerSide] = useState<"offering" | "wanting" | null>(null);
  const [pickerSearch, setPickerSearch] = useState("");
  const [pickerRarity, setPickerRarity] = useState<string>("ALL");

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

  const handleAddItem = (itemName: string) => {
    if (pickerSide === "offering" && offeringItems.length < MAX_SLOTS) {
      setOfferingItems([...offeringItems, itemName]);
    } else if (pickerSide === "wanting" && wantingItems.length < MAX_SLOTS) {
      setWantingItems([...wantingItems, itemName]);
    }
    setPickerSide(null);
    setPickerSearch("");
  };

  const handleRemoveItem = (side: "offering" | "wanting", index: number) => {
    if (side === "offering") {
      setOfferingItems(offeringItems.filter((_, i) => i !== index));
    } else {
      setWantingItems(wantingItems.filter((_, i) => i !== index));
    }
  };

  const handlePostTrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      return alert("Vui lòng nhập tên tài khoản Roblox của bạn!");
    }
    if (offeringItems.length === 0 || wantingItems.length === 0) {
      return alert("Mỗi bên cần có ít nhất 1 vật phẩm để trao đổi!");
    }

    setSubmitting(true);
    const { error } = await supabase.from("trades").insert([
      {
        username: username.trim(),
        offering: offeringItems.join(", "),
        wanting: wantingItems.join(", "),
        note: note.trim() || "Không có ghi chú",
        discord_verified: Boolean(verifiedDiscord),
        discord_username: verifiedDiscord?.username ?? null,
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

  // Tách chuỗi "Trái A, Trái B" từ database thành mảng các món
  const parseItems = (raw: string) =>
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const filteredTrades = trades.filter((t) => {
    const createdTime = new Date(t.created_at).getTime();
    if (!Number.isNaN(createdTime) && now - createdTime >= OFFER_TTL_MS) {
      return false;
    }

    const matchesSearch =
      t.offering.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.wanting.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.username.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;
    if (rarityFilter === "ALL") return true;

    const allItems = [...parseItems(t.offering), ...parseItems(t.wanting)];
    return allItems.some((name) => getItemMeta(name).rarity === rarityFilter);
  });

  const filteredPickerItems = ROBLOX_ITEMS.filter((item) => {
    const matchName = item.name.toLowerCase().includes(pickerSearch.toLowerCase());
    const matchRarity = pickerRarity === "ALL" || item.rarity === pickerRarity;
    return matchName && matchRarity;
  });

  return (
    <div className="min-h-screen bg-[#050c1d] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
  <div className="-top-32 -left-24 absolute h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
  <div className="right-0 bottom-0 absolute h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
</div>
{/* Trang trí trái ác quỷ mờ ở rìa xung quanh */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
      >
        {[
          {
        name: "Trái Kitsune",
    pos: "top-24 left-12",
    rotate: "-14deg",
    opacity: "opacity-[0.18]",
    scale: "5",
    delay: "0s",
          },
          {
        name: "Trái Tiger",
    pos: "top-32 right-12",
    rotate: "16deg",
    opacity: "opacity-[0.18]",
    scale: "5",
    delay: "1.5s",
          },
          {
        name: "Trái Dough",
    pos: "bottom-24 left-14",
    rotate: "12deg",
    opacity: "opacity-[0.16]",
    scale: "5",
    delay: "2.5s",
          },
          {
      name: "Trái Buddha",
    pos: "bottom-16 right-14",
    rotate: "-12deg",
    opacity: "opacity-[0.16]",
    scale: "5",
    delay: "3.5s"
          },
        ].map((deco, idx) => {
          const meta = getItemMeta(deco.name);
          return (
            <div
  key={`${deco.name}-${idx}`}
  style={

    {
      "--fruit-rotate": deco.rotate,
      "--fruit-scale": deco.scale,
      animationDelay: deco.delay,
    } as React.CSSProperties
  }
  className={`absolute ${deco.pos} ${deco.opacity} animate-float-fruit blur-[0.5px]`}
>
  <FruitIcon item={meta} size="sm" />
</div>
          );
        })}
      </div>
      
      {/* Header */}
      
      <header

      
      className="border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-md sticky top-0 z-10">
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
                Sàn trao đổi nhiều vật phẩm (tối đa 4v4)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{filteredTrades.length} kèo đang mở</span>
          </div>

          <div className="flex items-center gap-3">
            {verifiedDiscord ? (
              <div className="flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-950/40 px-3 py-1.5 text-xs text-sky-200">
                {verifiedDiscord.avatarUrl && (
                  <img
                    src={verifiedDiscord.avatarUrl}
                    alt={verifiedDiscord.username}
                    className="h-5 w-5 rounded-full object-cover"
                  />
                )}
                <DiscordVerifiedBadge username={verifiedDiscord.username} />
                <button
                  type="button"
                  onClick={() => {
                    document.cookie = "verified_discord=; path=/; max-age=0";
                    setVerifiedDiscord(null);
                  }}
                  className="ml-1 text-slate-300 underline hover:text-white cursor-pointer"
                >
                  Hủy liên kết
                </button>
              </div>
            ) : (
              <a
                href="/api/auth/discord"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition"
              >
                Xác minh Discord
              </a>
            )}
            {currentUser ? (
  <div className="flex items-center gap-2">
    <Link
      href={`/user/${encodeURIComponent(currentUser.username)}`}
      className="rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-sm font-medium text-emerald-400 transition"
    >
      {currentUser.username}
    </Link>
    <button
      onClick={async () => {
        await supabase.auth.signOut();
        setCurrentUser(null);
        setUsername("");
      }}
      className="rounded-lg bg-slate-800 hover:bg-red-600/80 px-3 py-2 text-sm text-slate-300 hover:text-white transition"
    >
      Đăng xuất
    </button>
  </div>
) : (
  <Link
    href="/auth"
    className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-sm font-medium text-white transition"
  >
    Đăng nhập / Đăng ký
  </Link>
)}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Form đăng kèo 4 ô mỗi bên */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-5 bg-emerald-400 rounded-full" />
              Đăng kèo trao đổi mới
            </h2>
            <span className="text-xs text-slate-400">
              Chọn tối đa 4 trái / gamepass cho mỗi bên
            </span>
          </div>

          <form onSubmit={handlePostTrade} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Tên Roblox của bạn *
                  </label>
                  {verifiedDiscord && (
                    <DiscordVerifiedBadge username={verifiedDiscord.username} />
                  )}
                </div>
                <input
                  type="text"
                  placeholder="VD: NguyenVanA_RBX"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
                />
                <p className="mt-1.5 text-[11px] text-slate-400">
                  {verifiedDiscord
                    ? `Tin đăng của bạn sẽ gắn huy hiệu tích xanh Discord (@${verifiedDiscord.username}).`
                    : "Bấm “Xác minh Discord” ở góc trên để gắn huy hiệu tích xanh khi đăng tin."}
                </p>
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

            {/* Bàn Trade 4 ô Offering <-> 4 ô Wanting */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
              {/* Cột Offering */}
              <div className="p-4 rounded-2xl bg-cyan-950/25 border border-cyan-500/35">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Tôi có ({offeringItems.length}/4)
                  </span>
                  <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/15 px-2.5 py-0.5 rounded-full">
                    Tổng Value: ~{calculateTotalValue(offeringItems)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const itemName = offeringItems[slotIdx];
                    if (itemName) {
                      const meta = getItemMeta(itemName);
                      return (
                        <div
                          key={slotIdx}
className={`relative flex items-center gap-2 p-2 rounded-xl border ${getBloxFruitRarityCard(meta?.rarity)}`}
                        >
                          <FruitIcon item={meta} size="sm" />
                          <div className="min-w-0 pr-4">
                            <p className="text-xs font-bold text-white truncate">
                              {meta.name}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {meta.value}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem("offering", slotIdx)}
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-500 text-slate-400 hover:text-white text-xs flex items-center justify-center transition cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        onClick={() => {
                          setPickerSide("offering");
                          setPickerRarity("ALL");
                        }}
                        className="h-[52px] rounded-xl border border-dashed border-emerald-500/30 hover:border-emerald-400 hover:bg-emerald-500/10 text-emerald-400/80 hover:text-emerald-300 text-xs font-medium flex items-center justify-center gap-1 transition cursor-pointer"
                      >
                        + Thêm trái
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nút đảo chiều 2 bên */}
              <button
                type="button"
                title="Đảo chiều 2 bên"
                onClick={() => {
                  const temp = [...offeringItems];
                  setOfferingItems([...wantingItems]);
                  setWantingItems(temp);
                }}
                className="mx-auto w-10 h-10 rounded-full bg-slate-800/90 text-slate-300 flex items-center justify-center border border-slate-700 hover:border-cyan-400/70 hover:text-cyan-300 transition-all active:rotate-180 duration-300"
      >
              
                ⇄
              </button>

              {/* Cột Wanting */}
              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/25 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Tôi muốn đổi ({wantingItems.length}/4)
                  </span>
                  <span className="text-xs font-semibold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full">
                    Tổng Value: ~{calculateTotalValue(wantingItems)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const itemName = wantingItems[slotIdx];
                    if (itemName) {
                      const meta = getItemMeta(itemName);
                      return (
                        <div
                          key={slotIdx}
           className={`relative flex items-center gap-2 p-2 rounded-xl border ${getBloxFruitRarityCard(meta?.rarity)}`}
                        >
                          <FruitIcon item={meta} size="sm" />
                          <div className="min-w-0 pr-4">
                            <p className="text-xs font-bold text-white truncate">
                              {meta.name}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {meta.value}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem("wanting", slotIdx)}
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-500 text-slate-400 hover:text-white text-xs flex items-center justify-center transition cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        onClick={() => {
                          setPickerSide("wanting");
                          setPickerRarity("ALL");
                        }}
                        className="h-[52px] rounded-xl border border-dashed border-amber-500/30 hover:border-amber-400 hover:bg-amber-500/10 text-amber-400/80 hover:text-amber-300 text-xs font-medium flex items-center justify-center gap-1 transition cursor-pointer"
                      >
                        + Thêm trái
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="submit"
  disabled={submitting}
  className="group relative w-full overflow-hidden rounded-xl border-2 border-yellow-200 bg-gradient-to-b from-yellow-300 via-amber-500 to-amber-600 px-6 py-3.5 text-base font-extrabold uppercase tracking-wider text-amber-950 shadow-[0_4px_0_#92400e,0_8px_20px_rgba(245,158,11,0.35)] transition-all duration-150 hover:-translate-y-0.5 hover:from-yellow-200 hover:via-amber-400 hover:to-amber-500 hover:shadow-[0_6px_0_#92400e,0_12px_25px_rgba(251,191,36,0.5)] active:translate-y-1 active:shadow-[0_1px_0_#92400e] disabled:cursor-not-allowed disabled:opacity-60"
>
  <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[200%]" />
  <span className="relative flex items-center justify-center gap-2 drop-shadow-[0_1px_0_rgba(255,255,255,0.5)]">
    {submitting ? "Đang đăng kèo..." : "💰 Đăng tin trao đổi"}
  </span>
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
              <div className="flex flex-wrap gap-1.5 mt-2">
                {["ALL", "Mythical", "Legendary", "Rare", "Uncommon", "Common", "Gamepass"].map(
                  (tab) => (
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
                  )
                )}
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredTrades.map((trade) => {
                const offerList = parseItems(trade.offering);
                const wantList = parseItems(trade.wanting);
                const showVerifiedBadge = Boolean(trade.discord_verified);

                return (
                  <div
  key={trade.id}
  className="rounded-2xl bg-slate-900/90 hover:bg-slate-900 border border-slate-800/80 p-4 space-y-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50"
>
                    {/* Profile Roblox thật + Huy hiệu tích xanh Discord + Copy tên */}
                    <div className="space-y-2">
                      <RobloxUserBadge
                        username={trade.username}
                        copied={copiedId === trade.id}
                        onCopy={() => handleCopyUsername(trade.id, trade.username)}
                      />
                      {showVerifiedBadge && (
                        <div className="flex items-center gap-2">
                          <DiscordVerifiedBadge username={trade.discord_username} />
                        </div>
                      )}
                    </div>

                    {/* Khung nhiều vật phẩm Offering -> Wanting */}
                    <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800/80">
                      {/* Bên Có */}
                      <div className="space-y-2 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-bold text-emerald-400">
                            Có ({offerList.length})
                          </span>
                          <span className="text-[10px] text-emerald-300/80 font-medium">
                            ~{calculateTotalValue(offerList)}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {offerList.map((name, i) => {
                            const meta = getItemMeta(name);
                            return (
                              <div
                                key={i}
                                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${getBloxFruitRarityCard(meta?.rarity)}`}
                              >
                                <FruitIcon item={meta} size="sm" />
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-white truncate">
                                    {meta.name}
                                  </p>
                                  <span
                                    className={`inline-block text-[9px] px-1.5 rounded border ${meta.badgeColor}`}
                                  >
                                    {meta.rarity}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-center px-1 text-slate-500 font-bold">
                        ➔
                      </div>

                      {/* Bên Cần */}
                      <div className="space-y-2 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-bold text-amber-400">
                            Cần ({wantList.length})
                          </span>
                          <span className="text-[10px] text-amber-300/80 font-medium">
                            ~{calculateTotalValue(wantList)}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {wantList.map((name, i) => {
                            const meta = getItemMeta(name);
                            return (
                              <div
                                key={i}
                                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${getBloxFruitRarityCard(meta?.rarity)}`}
                              >
                                <FruitIcon item={meta} size="sm" />
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-white truncate">
                                    {meta.name}
                                  </p>
                                  <span
                                    className={`inline-block text-[9px] px-1.5 rounded border ${meta.badgeColor}`}
                                  >
                                    {meta.rarity}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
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

      {/* Cửa sổ chọn trái ác quỷ (Modal Picker) */}
      {pickerSide && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPickerSide(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-white">
                Chọn vật phẩm cho bên{" "}
                <span
                  className={
                    pickerSide === "offering" ? "text-emerald-400" : "text-amber-400"
                  }
                >
                  {pickerSide === "offering" ? "Tôi có" : "Tôi muốn đổi"}
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setPickerSide(null)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Tìm kiếm & Lọc độ hiếm trong Modal */}
            <div className="p-4 border-b border-slate-800 space-y-3 bg-slate-950/40">
              <input
                type="text"
                autoFocus
                placeholder="🔍 Gõ tên trái ác quỷ hoặc gamepass..."
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
              />
              <div className="flex flex-wrap gap-1.5">
                {["ALL", "Mythical", "Legendary", "Rare", "Uncommon", "Common", "Gamepass"].map(
                  (rar) => (
                    <button
                      key={rar}
                      type="button"
                      onClick={() => setPickerRarity(rar)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                        pickerRarity === rar
                          ? "bg-emerald-500 text-slate-950 font-semibold"
                          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      {rar === "ALL" ? "Tất cả" : rar}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Danh sách trái để bấm chọn */}
            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredPickerItems.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleAddItem(item.name)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-400/60 text-left transition cursor-pointer"
                >
                  <FruitIcon item={item} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {item.rarity} • {item.value}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}