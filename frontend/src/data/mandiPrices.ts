import type { MandiPrice, PriceHistoryPoint, PriceTrend } from '../types';

interface RawPrice {
  cropId: string;
  cropName: string;
  mandi: string;
  district: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  changePercent: number;
}

const RAW_PRICES: RawPrice[] = [
  { cropId: 'wheat', cropName: 'Wheat', mandi: 'Azadpur', district: 'New Delhi', state: 'Delhi', minPrice: 2400, maxPrice: 2600, modalPrice: 2485, changePercent: 1.2 },
  { cropId: 'wheat', cropName: 'Wheat', mandi: 'Karnal', district: 'Karnal', state: 'Haryana', minPrice: 2450, maxPrice: 2550, modalPrice: 2500, changePercent: 0.8 },
  { cropId: 'wheat', cropName: 'Wheat', mandi: 'Indore', district: 'Indore', state: 'Madhya Pradesh', minPrice: 2350, maxPrice: 2475, modalPrice: 2410, changePercent: -0.3 },
  { cropId: 'paddy', cropName: 'Paddy (Rice)', mandi: 'Kurukshetra', district: 'Kurukshetra', state: 'Haryana', minPrice: 2180, maxPrice: 2280, modalPrice: 2230, changePercent: 0.5 },
  { cropId: 'paddy', cropName: 'Paddy (Rice)', mandi: 'Raipur', district: 'Raipur', state: 'Chhattisgarh', minPrice: 2050, maxPrice: 2200, modalPrice: 2140, changePercent: -0.2 },
  { cropId: 'paddy', cropName: 'Paddy (Rice)', mandi: 'Patna', district: 'Patna', state: 'Bihar', minPrice: 2100, maxPrice: 2250, modalPrice: 2185, changePercent: 0.9 },
  { cropId: 'onion', cropName: 'Onion', mandi: 'Lasalgaon', district: 'Nashik', state: 'Maharashtra', minPrice: 1400, maxPrice: 1900, modalPrice: 1650, changePercent: 6.4 },
  { cropId: 'onion', cropName: 'Onion', mandi: 'Pimpalgaon', district: 'Nashik', state: 'Maharashtra', minPrice: 1450, maxPrice: 1850, modalPrice: 1680, changePercent: 5.1 },
  { cropId: 'onion', cropName: 'Onion', mandi: 'Azadpur', district: 'New Delhi', state: 'Delhi', minPrice: 1600, maxPrice: 2100, modalPrice: 1850, changePercent: 7.2 },
  { cropId: 'tomato', cropName: 'Tomato', mandi: 'Kolar', district: 'Kolar', state: 'Karnataka', minPrice: 900, maxPrice: 1600, modalPrice: 1250, changePercent: -3.5 },
  { cropId: 'tomato', cropName: 'Tomato', mandi: 'Bengaluru', district: 'Bengaluru', state: 'Karnataka', minPrice: 1000, maxPrice: 1700, modalPrice: 1350, changePercent: -2.1 },
  { cropId: 'potato', cropName: 'Potato', mandi: 'Agra', district: 'Agra', state: 'Uttar Pradesh', minPrice: 1100, maxPrice: 1400, modalPrice: 1265, changePercent: 1.8 },
  { cropId: 'potato', cropName: 'Potato', mandi: 'Hooghly', district: 'Hooghly', state: 'West Bengal', minPrice: 1050, maxPrice: 1350, modalPrice: 1190, changePercent: 0.6 },
  { cropId: 'cotton', cropName: 'Cotton', mandi: 'Rajkot', district: 'Rajkot', state: 'Gujarat', minPrice: 6800, maxPrice: 7200, modalPrice: 7020, changePercent: 0.4 },
  { cropId: 'cotton', cropName: 'Cotton', mandi: 'Akola', district: 'Akola', state: 'Maharashtra', minPrice: 6600, maxPrice: 7050, modalPrice: 6890, changePercent: -0.6 },
  { cropId: 'soybean', cropName: 'Soybean', mandi: 'Ujjain', district: 'Ujjain', state: 'Madhya Pradesh', minPrice: 4500, maxPrice: 4800, modalPrice: 4650, changePercent: 1.1 },
  { cropId: 'soybean', cropName: 'Soybean', mandi: 'Indore', district: 'Indore', state: 'Madhya Pradesh', minPrice: 4550, maxPrice: 4850, modalPrice: 4700, changePercent: 1.6 },
  { cropId: 'mustard', cropName: 'Mustard', mandi: 'Jaipur', district: 'Jaipur', state: 'Rajasthan', minPrice: 5400, maxPrice: 5750, modalPrice: 5580, changePercent: 0.7 },
  { cropId: 'mustard', cropName: 'Mustard', mandi: 'Sri Ganganagar', district: 'Sri Ganganagar', state: 'Rajasthan', minPrice: 5500, maxPrice: 5850, modalPrice: 5660, changePercent: 1.0 },
  { cropId: 'maize', cropName: 'Maize', mandi: 'Davanagere', district: 'Davanagere', state: 'Karnataka', minPrice: 1950, maxPrice: 2150, modalPrice: 2060, changePercent: -0.8 },
  { cropId: 'maize', cropName: 'Maize', mandi: 'Guntur', district: 'Guntur', state: 'Andhra Pradesh', minPrice: 2000, maxPrice: 2250, modalPrice: 2120, changePercent: 0.2 },
  { cropId: 'chana', cropName: 'Chickpea (Chana)', mandi: 'Bhopal', district: 'Bhopal', state: 'Madhya Pradesh', minPrice: 5200, maxPrice: 5500, modalPrice: 5380, changePercent: -1.2 },
  { cropId: 'chana', cropName: 'Chickpea (Chana)', mandi: 'Jalgaon', district: 'Jalgaon', state: 'Maharashtra', minPrice: 5150, maxPrice: 5450, modalPrice: 5290, changePercent: -0.9 },
  { cropId: 'turmeric', cropName: 'Turmeric', mandi: 'Sangli', district: 'Sangli', state: 'Maharashtra', minPrice: 12800, maxPrice: 14200, modalPrice: 13450, changePercent: 2.8 },
  { cropId: 'turmeric', cropName: 'Turmeric', mandi: 'Nizamabad', district: 'Nizamabad', state: 'Telangana', minPrice: 12200, maxPrice: 13800, modalPrice: 12900, changePercent: 2.2 },
  { cropId: 'moong', cropName: 'Green Gram (Moong)', mandi: 'Jaipur', district: 'Jaipur', state: 'Rajasthan', minPrice: 7600, maxPrice: 8000, modalPrice: 7820, changePercent: -0.4 },
  { cropId: 'banana', cropName: 'Banana', mandi: 'Jalgaon', district: 'Jalgaon', state: 'Maharashtra', minPrice: 1150, maxPrice: 1450, modalPrice: 1305, changePercent: 0.3 },
  { cropId: 'mango', cropName: 'Mango', mandi: 'Lucknow', district: 'Lucknow', state: 'Uttar Pradesh', minPrice: 3200, maxPrice: 4500, modalPrice: 3850, changePercent: -1.5 },
  { cropId: 'apple', cropName: 'Apple', mandi: 'Shimla', district: 'Shimla', state: 'Himachal Pradesh', minPrice: 3500, maxPrice: 5200, modalPrice: 4350, changePercent: 0.0 },
  { cropId: 'groundnut', cropName: 'Groundnut', mandi: 'Rajkot', district: 'Rajkot', state: 'Gujarat', minPrice: 5800, maxPrice: 6200, modalPrice: 6010, changePercent: 0.5 },
  { cropId: 'sugarcane', cropName: 'Sugarcane', mandi: 'Meerut', district: 'Meerut', state: 'Uttar Pradesh', minPrice: 2900, maxPrice: 3400, modalPrice: 3150, changePercent: 0.0 },
];

const UPDATED_ON = '2026-08-23';
const UNIT = 'quintal';

function trendOf(changePercent: number): PriceTrend {
  if (changePercent > 0.3) return 'up';
  if (changePercent < -0.3) return 'down';
  return 'stable';
}

export const MANDI_PRICES: MandiPrice[] = RAW_PRICES.map((r, i) => ({
  ...r,
  id: `mp-${i + 1}`,
  unit: UNIT,
  updatedOn: UPDATED_ON,
  trend: trendOf(r.changePercent),
}));

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generatePriceHistory(cropName: string, days = 30): PriceHistoryPoint[] {
  const anchor = MANDI_PRICES.find((p) => p.cropName === cropName);
  const endPrice = anchor ? anchor.modalPrice : 2000;
  const rng = mulberry32(hashString(cropName));
  const end = Date.UTC(2026, 7, 23);
  const points: PriceHistoryPoint[] = [];
  let price = endPrice * (1 + (rng() - 0.5) * 0.08);
  for (let d = days - 1; d >= 0; d--) {
    const drift = (endPrice - price) * 0.12;
    price = price + drift + price * (rng() - 0.5) * 0.02;
    const date = new Date(end - d * 86400000);
    points.push({ date: date.toISOString().slice(0, 10), price: Math.round(price) });
  }
  points[points.length - 1] = {
    date: new Date(end).toISOString().slice(0, 10),
    price: endPrice,
  };
  return points;
}
