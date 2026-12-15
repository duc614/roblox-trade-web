export interface TradeItem {
  name: string;
  rarity: 'Mythical' | 'Legendary' | 'Rare' | 'Gamepass';
  value: string;
  badgeColor: string;
}

export const ROBLOX_ITEMS: TradeItem[] = [
  { name: 'Trái Kitsune', rarity: 'Mythical', value: '130M', badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
  { name: 'Trái Dragon', rarity: 'Mythical', value: '180M', badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
  { name: 'Trái Leopard', rarity: 'Mythical', value: '45M', badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
  { name: 'Trái Dough', rarity: 'Mythical', value: '25M', badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
  { name: 'Trái T-Rex', rarity: 'Mythical', value: '20M', badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
  { name: 'Trái Buddha', rarity: 'Legendary', value: '8M', badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
  { name: 'Trái Portal', rarity: 'Legendary', value: '8M', badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
  { name: '2x Mastery', rarity: 'Gamepass', value: '50M', badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  { name: '2x Money', rarity: 'Gamepass', value: '50M', badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  { name: '+1 Fruit Storage', rarity: 'Gamepass', value: '55M', badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
];

export function getItemMeta(itemName: string): TradeItem {
  return (
    ROBLOX_ITEMS.find((item) => item.name === itemName) || {
      name: itemName,
      rarity: 'Rare',
      value: 'N/A',
      badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
    }
  );
}