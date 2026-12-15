export type ItemRarity =
  | "Mythical"
  | "Legendary"
  | "Rare"
  | "Uncommon"
  | "Common"
  | "Gamepass"
  | "Skin";

export interface TradeItem {
  name: string;
  rarity: ItemRarity;
  value: string;
  numValue: number; // Dùng để tự cộng tổng giá trị 4 ô
  image: string;
  emoji: string;
  badgeColor: string;
  baseFruit?: string; // Dùng cho Skin (VD: "Trái Bomb", "Trái Pain")
}

export const ROBLOX_ITEMS: TradeItem[] = [
  // --- MYTHICAL (Cập nhật lại Value chuẩn hơn) ---
  { name: "Trái Dragon", rarity: "Mythical", value: "360M", numValue: 360000000, image: "/fruits/dragon.png", emoji: "🐉", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Kitsune", rarity: "Mythical", value: "185M", numValue: 185000000, image: "/fruits/kitsune.png", emoji: "🦊", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Yeti", rarity: "Mythical", value: "140M", numValue: 140000000, image: "/fruits/yeti.png", emoji: "❄️", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Gas", rarity: "Mythical", value: "85M", numValue: 85000000, image: "/fruits/gas.png", emoji: "💨", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Leopard", rarity: "Mythical", value: "50M", numValue: 50000000, image: "/fruits/leopard.png", emoji: "🐆", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Dough", rarity: "Mythical", value: "30M", numValue: 30000000, image: "/fruits/dough.png", emoji: "🍩", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái T-Rex", rarity: "Mythical", value: "20M", numValue: 20000000, image: "/fruits/trex.png", emoji: "🦖", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Control", rarity: "Mythical", value: "15M", numValue: 15000000, image: "/fruits/control.jpg", emoji: "💠", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Mammoth", rarity: "Mythical", value: "10M", numValue: 10000000, image: "/fruits/mammoth.png", emoji: "🦣", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Spirit", rarity: "Mythical", value: "10M", numValue: 10000000, image: "/fruits/spirit.png", emoji: "👻", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Venom", rarity: "Mythical", value: "9M", numValue: 9000000, image: "/fruits/venom.png", emoji: "🐍", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Shadow", rarity: "Mythical", value: "6.5M", numValue: 6500000, image: "/fruits/shadow.png", emoji: "🦇", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Gravity", rarity: "Mythical", value: "4M", numValue: 4000000, image: "/fruits/gravity.png", emoji: "🪐", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },

  // --- LEGENDARY ---
  { name: "Trái Buddha", rarity: "Legendary", value: "10M", numValue: 10000000, image: "/fruits/buddha.jpg", emoji: "🧘", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Portal", rarity: "Legendary", value: "10M", numValue: 10000000, image: "/fruits/portal.png", emoji: "🌀", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Rumble", rarity: "Legendary", value: "8M", numValue: 8000000, image: "/fruits/rumble.png", emoji: "⚡", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Blizzard", rarity: "Legendary", value: "5M", numValue: 5000000, image: "/fruits/blizard.jpg", emoji: "🌨️", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Sound", rarity: "Legendary", value: "3.5M", numValue: 3500000, image: "/fruits/sound.png", emoji: "🎵", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Pain", rarity: "Legendary", value: "2.5M", numValue: 2500000, image: "/fruits/pain.png", emoji: "🐾", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Phoenix", rarity: "Legendary", value: "2.2M", numValue: 2200000, image: "/fruits/phoenix.png", emoji: "🔥", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Spider", rarity: "Legendary", value: "1.5M", numValue: 1500000, image: "/fruits/spider.png", emoji: "🕸️", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Love", rarity: "Legendary", value: "1.3M", numValue: 1300000, image: "/fruits/love.png", emoji: "💖", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Quake", rarity: "Legendary", value: "1M", numValue: 1000000, image: "/fruits/quake.png", emoji: "🌊", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },

  // --- RARE ---
  { name: "Trái Magma", rarity: "Rare", value: "1.2M", numValue: 1200000, image: "/fruits/magma.png", emoji: "🌋", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Light", rarity: "Rare", value: "850K", numValue: 850000, image: "/fruits/light.png", emoji: "✨", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Ghost", rarity: "Rare", value: "800K", numValue: 800000, image: "/fruits/ghost.png", emoji: "👻", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Barrier", rarity: "Rare", value: "800K", numValue: 800000, image: "/fruits/barrier.png", emoji: "🧱", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Rubber", rarity: "Rare", value: "700K", numValue: 700000, image: "/fruits/rubber.png", emoji: "🎈", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },

  // --- UNCOMMON ---
  { name: "Trái Diamond", rarity: "Uncommon", value: "750K", numValue: 750000, image: "/fruits/diamond.png", emoji: "💎", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Ice", rarity: "Uncommon", value: "550K", numValue: 550000, image: "/fruits/ice.png", emoji: "🧊", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Sand", rarity: "Uncommon", value: "420K", numValue: 420000, image: "/fruits/sand.png", emoji: "⏳", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Dark", rarity: "Uncommon", value: "400K", numValue: 400000, image: "/fruits/dark.png", emoji: "🌑", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Falcon", rarity: "Uncommon", value: "300K", numValue: 300000, image: "/fruits/falcon.png", emoji: "🦅", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Flame", rarity: "Uncommon", value: "250K", numValue: 250000, image: "/fruits/flame.png", emoji: "🔥", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },

  // --- COMMON ---
  { name: "Trái Spike", rarity: "Common", value: "180K", numValue: 180000, image: "/fruits/spike.png", emoji: "🌵", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Smoke", rarity: "Common", value: "100K", numValue: 100000, image: "/fruits/smoke.png", emoji: "☁️", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Bomb", rarity: "Common", value: "80K", numValue: 80000, image: "/fruits/bomb.jpg", emoji: "💣", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Spring", rarity: "Common", value: "60K", numValue: 60000, image: "/fruits/spring.png", emoji: "🌀", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Blade", rarity: "Common", value: "50K", numValue: 50000, image: "/fruits/blade.jpg", emoji: "🗡️", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Spin", rarity: "Common", value: "7.5K", numValue: 7500, image: "/fruits/spin.png", emoji: "🌪️", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Rocket", rarity: "Common", value: "5K", numValue: 5000, image: "/fruits/rocket.png", emoji: "🚀", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },

  // --- SKIN TRÁI ÁC QUỶ (Các skin bạn đã tải + bộ skin Blox Fruits phổ biến) ---
  { name: "Skin Celestial (Pain)", baseFruit: "Trái Pain", rarity: "Skin", value: "95M", numValue: 95000000, image: "/fruits/celestial.jpg", emoji: "🌌", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Nuclear (Bomb)", baseFruit: "Trái Bomb", rarity: "Skin", value: "35M", numValue: 35000000, image: "/fruits/buclear.jpg", emoji: "☢️", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Celebration (Bomb)", baseFruit: "Trái Bomb", rarity: "Skin", value: "25M", numValue: 25000000, image: "/fruits/celebration bomb.jpg", emoji: "🎆", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin East Dragon", baseFruit: "Trái Dragon", rarity: "Skin", value: "420M", numValue: 420000000, image: "/fruits/east-dragon.png", emoji: "🐲", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin West Dragon", baseFruit: "Trái Dragon", rarity: "Skin", value: "450M", numValue: 450000000, image: "/fruits/west-dragon.png", emoji: "🔥", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Eclipse (Dragon)", baseFruit: "Trái Dragon", rarity: "Skin", value: "650M", numValue: 650000000, image: "/fruits/eclipse.png", emoji: "🌑", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Crimson Kitsune", baseFruit: "Trái Kitsune", rarity: "Skin", value: "240M", numValue: 240000000, image: "/fruits/crimson-kitsune.png", emoji: "🦊", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Frost Yeti", baseFruit: "Trái Yeti", rarity: "Skin", value: "175M", numValue: 175000000, image: "/fruits/frost-yeti.png", emoji: "🧊", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Rose Quartz (Dough)", baseFruit: "Trái Dough", rarity: "Skin", value: "55M", numValue: 55000000, image: "/fruits/rose-dough.png", emoji: "🌸", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Skin Golden Buddha", baseFruit: "Trái Buddha", rarity: "Skin", value: "30M", numValue: 30000000, image: "/fruits/golden-buddha.png", emoji: "✨", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },

  // --- GAMEPASS ---
  { name: "Fruit Notifier", rarity: "Gamepass", value: "450M", numValue: 450000000, image: "/fruits/gamepass.png", emoji: "📡", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Dark Blade", rarity: "Gamepass", value: "220M", numValue: 220000000, image: "/fruits/gamepass.png", emoji: "🗡️", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "+1 Fruit Storage", rarity: "Gamepass", value: "90M", numValue: 90000000, image: "/fruits/gamepass.png", emoji: "🎒", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "2x Mastery", rarity: "Gamepass", value: "85M", numValue: 85000000, image: "/fruits/gamepass.png", emoji: "⚔️", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "2x Money", rarity: "Gamepass", value: "85M", numValue: 85000000, image: "/fruits/gamepass.png", emoji: "💰", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "2x Boss Drops", rarity: "Gamepass", value: "50M", numValue: 50000000, image: "/fruits/gamepass.png", emoji: "👑", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Fast Boats", rarity: "Gamepass", value: "50M", numValue: 50000000, image: "/fruits/gamepass.png", emoji: "🚤", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
];

export function getItemMeta(itemName: string): TradeItem {
  const cleanName = itemName.trim();
  return (
    ROBLOX_ITEMS.find((item) => item.name.toLowerCase() === cleanName.toLowerCase()) || {
      name: cleanName,
      rarity: "Common",
      value: "0",
      numValue: 0,
      image: "",
      emoji: "🍏",
      badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30",
    }
  );
}

// Tính tổng giá trị của danh sách nhiều trái/skin và format đẹp (VD: 1.2B, 185M, 850K)
export function calculateTotalValue(itemNames: string[]): string {
  const total = itemNames.reduce((sum, name) => sum + getItemMeta(name).numValue, 0);
  if (total === 0) return "0";
  if (total >= 1_000_000_000) {
    return `${Number((total / 1_000_000_000).toFixed(2))}B`;
  }
  if (total >= 1_000_000) {
    return `${Number((total / 1_000_000).toFixed(1))}M`;
  }
  if (total >= 1_000) {
    return `${Number((total / 1_000).toFixed(0))}K`;
  }
  return total.toString();
}