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
  // --- MYTHICAL ---
  { name: "Trái West Dragon", rarity: "Mythical", value: "2.88B", numValue: 2_880_000_000, image: "/fruits/dragon.jpg", emoji: "🐉", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái East Dragon", rarity: "Mythical", value: "2.4B", numValue: 2_400_000_000, image: "/fruits/dragon.jpg", emoji: "🐲", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Kitsune", rarity: "Mythical", value: "480M", numValue: 480_000_000, image: "/fruits/kitsune.jpg", emoji: "🦊", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Magnet", rarity: "Mythical", value: "340M", numValue: 340_000_000, image: "/fruits/magnet.jpg", emoji: "🧲", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Venom", rarity: "Mythical", value: "100M", numValue: 100_000_000, image: "/fruits/venom.jpg", emoji: "🐍", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Control", rarity: "Mythical", value: "90M", numValue: 90_000_000, image: "/fruits/control.jpg", emoji: "💠", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Tiger", rarity: "Mythical", value: "80M", numValue: 80_000_000, image: "/fruits/tiger.jpg", emoji: "🐯", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Yeti", rarity: "Mythical", value: "70M", numValue: 70_000_000, image: "/fruits/yeti.jpg", emoji: "❄️", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Gas", rarity: "Mythical", value: "60M", numValue: 60_000_000, image: "/fruits/gas.jpg", emoji: "💨", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Dough", rarity: "Mythical", value: "30M", numValue: 30_000_000, image: "/fruits/mochi.jpg", emoji: "🍩", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái T-Rex", rarity: "Mythical", value: "20M", numValue: 20_000_000, image: "/fruits/t rex.jpg", emoji: "🦖", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Gravity", rarity: "Mythical", value: "10M", numValue: 10_000_000, image: "/fruits/gravity.jpg", emoji: "🪐", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Mammoth", rarity: "Mythical", value: "10M", numValue: 10_000_000, image: "/fruits/mammoth.jpg", emoji: "🦣", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Spirit", rarity: "Mythical", value: "10M", numValue: 10_000_000, image: "/fruits/spriit.jpg", emoji: "👻", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { name: "Trái Shadow", rarity: "Mythical", value: "6.5M", numValue: 6_500_000, image: "/fruits/shadow.jpg", emoji: "🦇", badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30" },

  // --- LEGENDARY ---
  { name: "Trái Lightning", rarity: "Legendary", value: "20M", numValue: 20_000_000, image: "/fruits/lightning.jpg", emoji: "⚡", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Pain", rarity: "Legendary", value: "10M", numValue: 10_000_000, image: "/fruits/pain.jpg", emoji: "🐾", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Portal", rarity: "Legendary", value: "10M", numValue: 10_000_000, image: "/fruits/portal.jpg", emoji: "🌀", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Buddha", rarity: "Legendary", value: "10M", numValue: 10_000_000, image: "/fruits/buddha.jpg", emoji: "🧘", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Blizzard", rarity: "Legendary", value: "5M", numValue: 5_000_000, image: "/fruits/blizard.jpg", emoji: "🌨️", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Phoenix", rarity: "Legendary", value: "2.75M", numValue: 2_750_000, image: "/fruits/phoenix.jpg", emoji: "🔥", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Sound", rarity: "Legendary", value: "2.5M", numValue: 2_500_000, image: "/fruits/sound.jpg", emoji: "🎵", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Creation", rarity: "Legendary", value: "2M", numValue: 2_000_000, image: "/fruits/creation.jpg", emoji: "🧱", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Spider", rarity: "Legendary", value: "1.5M", numValue: 1_500_000, image: "/fruits/spider.jpg", emoji: "🕸️", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Love", rarity: "Legendary", value: "1.5M", numValue: 1_500_000, image: "/fruits/love.jpg", emoji: "💖", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  { name: "Trái Quake", rarity: "Legendary", value: "1M", numValue: 1_000_000, image: "/fruits/quake.jpg", emoji: "🌊", badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30" },

  // --- RARE ---
  { name: "Trái Magma", rarity: "Rare", value: "1.15M", numValue: 1_150_000, image: "/fruits/magma.jpg", emoji: "🌋", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Light", rarity: "Rare", value: "800K", numValue: 800_000, image: "/fruits/light.jpg", emoji: "✨", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Ghost", rarity: "Rare", value: "800K", numValue: 800_000, image: "/fruits/ghost.jpg", emoji: "👻", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  { name: "Trái Rubber", rarity: "Rare", value: "700K", numValue: 700_000, image: "/fruits/rubber.jpg", emoji: "🎈", badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30" },

  // --- UNCOMMON ---
  { name: "Trái Diamond", rarity: "Uncommon", value: "1M", numValue: 1_000_000, image: "/fruits/diamond.jpg", emoji: "💎", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Eagle", rarity: "Uncommon", value: "800K", numValue: 800_000, image: "/fruits/eagle.png", emoji: "🦅", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Ice", rarity: "Uncommon", value: "550K", numValue: 550_000, image: "/fruits/ice.jpg", emoji: "🧊", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Sand", rarity: "Uncommon", value: "420K", numValue: 420_000, image: "/fruits/sand.jpg", emoji: "⏳", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Dark", rarity: "Uncommon", value: "400K", numValue: 400_000, image: "/fruits/dark.jpg", emoji: "🌑", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { name: "Trái Flame", rarity: "Uncommon", value: "250K", numValue: 250_000, image: "/fruits/flame.jpg", emoji: "🔥", badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },

  // --- COMMON ---
  { name: "Trái Spike", rarity: "Common", value: "180K", numValue: 180_000, image: "/fruits/spike.jpg", emoji: "🌵", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Smoke", rarity: "Common", value: "100K", numValue: 100_000, image: "/fruits/smoke.jpg", emoji: "☁️", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Bomb", rarity: "Common", value: "80K", numValue: 80_000, image: "/fruits/bomb.jpg", emoji: "💣", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Spring", rarity: "Common", value: "60K", numValue: 60_000, image: "/fruits/spring.jpg", emoji: "🌀", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Blade", rarity: "Common", value: "50K", numValue: 50_000, image: "/fruits/blade.jpg", emoji: "🗡️", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Spin", rarity: "Common", value: "7.5K", numValue: 7_500, image: "/fruits/spin fruit.jpg", emoji: "🌪️", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },
  { name: "Trái Rocket", rarity: "Common", value: "5K", numValue: 5_000, image: "/fruits/rocket fruit.jpg", emoji: "🚀", badgeColor: "text-slate-300 bg-slate-500/15 border-slate-500/30" },

  // --- SKIN / CHROMATIC / LIMITED (Cập nhật giá trị thực + đúng file ảnh) ---
  { name: "Vibes (Frame Break)", rarity: "Skin", value: "10.56B", numValue: 10_560_000_000, image: "/fruits/vibe frame break.jpg", emoji: "🌌", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Doghouse (Frame Break)", rarity: "Skin", value: "10.08B", numValue: 10_080_000_000, image: "/fruits/doghouse frame.jpg", emoji: "🖼️", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Galaxy Empyrean", baseFruit: "Trái Kitsune", rarity: "Skin", value: "9.36B", numValue: 9_360_000_000, image: "/fruits/galaxy empyrean.jpg", emoji: "🌠", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Crimson Empyrean", baseFruit: "Trái Kitsune", rarity: "Skin", value: "7.38B", numValue: 7_380_000_000, image: "/fruits/crymson emperyan.jpg", emoji: "🔥", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Parrot (Chromatic)", rarity: "Skin", value: "7.08B", numValue: 7_080_000_000, image: "/fruits/parrot.jpg", emoji: "🦜", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Ember West Dragon", baseFruit: "Trái West Dragon", rarity: "Skin", value: "6.9B", numValue: 6_900_000_000, image: "/fruits/ember west dragon.jpg", emoji: "🐉", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Meme-Meme", rarity: "Skin", value: "6B", numValue: 6_000_000_000, image: "/fruits/meme.jpg", emoji: "🚧", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Purple Lightning", baseFruit: "Trái Lightning", rarity: "Skin", value: "5.19B", numValue: 5_190_000_000, image: "/fruits/purple lightning.jpg", emoji: "⚡", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Arcsteel Magnet", baseFruit: "Trái Magnet", rarity: "Skin", value: "3.12B", numValue: 3_120_000_000, image: "/fruits/arc steel magnet.jpg", emoji: "🧲", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Super Spirit Pain", baseFruit: "Trái Pain", rarity: "Skin", value: "3.03B", numValue: 3_030_000_000, image: "/fruits/super spirit pain.jpg", emoji: "🌈", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Runic Fiend", baseFruit: "Trái Yeti", rarity: "Skin", value: "2.16B", numValue: 2_160_000_000, image: "/fruits/runic field.jpg", emoji: "😈", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Divine Portal", baseFruit: "Trái Portal", rarity: "Skin", value: "2.07B", numValue: 2_070_000_000, image: "/fruits/divine portal.jpg", emoji: "✨", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Red Lightning", baseFruit: "Trái Lightning", rarity: "Skin", value: "2.04B", numValue: 2_040_000_000, image: "/fruits/red lightning.jpg", emoji: "⚡", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Fiend Yeti", baseFruit: "Trái Yeti", rarity: "Skin", value: "1.31B", numValue: 1_310_000_000, image: "/fruits/fiend yeti.jpg", emoji: "👹", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Celestial Pain", baseFruit: "Trái Pain", rarity: "Skin", value: "1.23B", numValue: 1_230_000_000, image: "/fruits/celestial.jpg", emoji: "🌌", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Werewolf", rarity: "Skin", value: "930M", numValue: 930_000_000, image: "/fruits/werewolf.jpg", emoji: "🐺", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Sadness Pain", baseFruit: "Trái Pain", rarity: "Skin", value: "690M", numValue: 690_000_000, image: "/fruits/sadness.jpg", emoji: "💧", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Azura Bomb", baseFruit: "Trái Bomb", rarity: "Skin", value: "460M", numValue: 460_000_000, image: "/fruits/azure.jpg", emoji: "💣", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Nuclear Bomb", baseFruit: "Trái Bomb", rarity: "Skin", value: "430M", numValue: 430_000_000, image: "/fruits/buclear.jpg", emoji: "☢️", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Thermite Bomb", baseFruit: "Trái Bomb", rarity: "Skin", value: "390M", numValue: 390_000_000, image: "/fruits/thermite.jpg", emoji: "🔥", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Starlight Gravity", baseFruit: "Trái Gravity", rarity: "Skin", value: "350M", numValue: 350_000_000, image: "/fruits/starlight gravity.jpg", emoji: "⭐", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Frustration Pain", baseFruit: "Trái Pain", rarity: "Skin", value: "350M", numValue: 350_000_000, image: "/fruits/fruistation.jpg", emoji: "😡", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Matrix Eagle", baseFruit: "Trái Eagle", rarity: "Skin", value: "350M", numValue: 350_000_000, image: "/fruits/maxtrix.jpg", emoji: "🦅", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Green Lightning", baseFruit: "Trái Lightning", rarity: "Skin", value: "210M", numValue: 210_000_000, image: "/fruits/green lightning.jpg", emoji: "⚡", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Requiem Eagle", baseFruit: "Trái Eagle", rarity: "Skin", value: "200M", numValue: 200_000_000, image: "/fruits/requiem.jpg", emoji: "🦅", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Rose Quartz Diamond", baseFruit: "Trái Diamond", rarity: "Skin", value: "180M", numValue: 180_000_000, image: "/fruits/rose quart.jpg", emoji: "🌸", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Yellow Lightning", baseFruit: "Trái Lightning", rarity: "Skin", value: "160M", numValue: 160_000_000, image: "/fruits/yrllow lightning.jpg", emoji: "⚡", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Emerald Diamond", baseFruit: "Trái Diamond", rarity: "Skin", value: "140M", numValue: 140_000_000, image: "/fruits/emerald.jpg", emoji: "💚", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Hellfire Gas", baseFruit: "Trái Gas", rarity: "Skin", value: "130M", numValue: 130_000_000, image: "/fruits/hell fire gas.jpg", emoji: "🔥", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Ruby Diamond", baseFruit: "Trái Diamond", rarity: "Skin", value: "80M", numValue: 80_000_000, image: "/fruits/red diamond.jpg", emoji: "❤️", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Torment Pain", baseFruit: "Trái Pain", rarity: "Skin", value: "80M", numValue: 80_000_000, image: "/fruits/torment.jpg", emoji: "🩸", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Glacier Eagle", baseFruit: "Trái Eagle", rarity: "Skin", value: "25M", numValue: 25_000_000, image: "/fruits/glacier.jpg", emoji: "❄️", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Scarlet Ghost", baseFruit: "Trái Ghost", rarity: "Skin", value: "20M", numValue: 20_000_000, image: "/fruits/scarlet ghost.jpg", emoji: "👻", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Celebration Bomb", baseFruit: "Trái Bomb", rarity: "Skin", value: "15M", numValue: 15_000_000, image: "/fruits/celebration bomb.jpg", emoji: "🎆", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Lime Blade", baseFruit: "Trái Blade", rarity: "Skin", value: "10M", numValue: 10_000_000, image: "/fruits/lime blade.jpg", emoji: "🗡️", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Topaz Diamond", baseFruit: "Trái Diamond", rarity: "Skin", value: "10M", numValue: 10_000_000, image: "/fruits/topaz.jpg", emoji: "🔶", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },
  { name: "Eclipse (Dragon)", baseFruit: "Trái Dragon", rarity: "Skin", value: "O/C", numValue: 0, image: "/fruits/eclipse.jpg", emoji: "🌑", badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/40" },

  // --- GAMEPASS & SCROLLS & SPECIAL ---
  { name: "Rabid Dog Blade", rarity: "Gamepass", value: "17.31B", numValue: 17_310_000_000, image: "/fruits/rabid dog blade.jpg", emoji: "⚔️", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Fruit Notifier", rarity: "Gamepass", value: "2.64B", numValue: 2_640_000_000, image: "/fruits/gamepass.png", emoji: "📡", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Dog Blade", rarity: "Gamepass", value: "1.83B", numValue: 1_830_000_000, image: "/fruits/dogblade.jpg", emoji: "🗡️", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Mythical Scrolls", rarity: "Gamepass", value: "1.11B", numValue: 1_110_000_000, image: "/fruits/mythical scroll.jpg", emoji: "📜", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Dark Blade", rarity: "Gamepass", value: "780M", numValue: 780_000_000, image: "/fruits/gamepass.png", emoji: "🗡️", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Legendary Scrolls", rarity: "Gamepass", value: "510M", numValue: 510_000_000, image: "/fruits/legendary scroll.jpg", emoji: "📜", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "2x Mastery", rarity: "Gamepass", value: "300M", numValue: 300_000_000, image: "/fruits/gamepass.png", emoji: "⚔️", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "2x Money", rarity: "Gamepass", value: "300M", numValue: 300_000_000, image: "/fruits/gamepass.png", emoji: "💰", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "+1 Fruit Storage", rarity: "Gamepass", value: "270M", numValue: 270_000_000, image: "/fruits/gamepass.png", emoji: "🎒", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "2x Boss Drops", rarity: "Gamepass", value: "180M", numValue: 180_000_000, image: "/fruits/gamepass.png", emoji: "👑", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { name: "Fast Boats", rarity: "Gamepass", value: "180M", numValue: 180_000_000, image: "/fruits/gamepass.png", emoji: "🚤", badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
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

// Tính tổng giá trị của danh sách nhiều trái/skin và format đẹp (VD: 2.88B, 480M, 800K)
export function calculateTotalValue(itemNames: string[]): string {
  const total = itemNames.reduce((sum, name) => sum + getItemMeta(name).numValue, 0);
  if (total === 0) return "0";
  if (total >= 1_000_000_000) {
    return `${Number((total / 1_000_000_000).toFixed(2))}B`;
  }
  if (total >= 1_000_000) {
    return `${Number((total / 1_000_000).toFixed(2))}M`;
  }
  if (total >= 1_000) {
    return `${Number((total / 1_000).toFixed(1))}K`;
  }
  return total.toString();
}