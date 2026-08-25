import type { MandiPrice, PriceFilter, PriceHistoryPoint, PriceStats } from '../types';
import { generatePriceHistory, MANDI_PRICES } from '../data/mandiPrices';
import { delay } from './storage';

export async function getMandiPrices(filter: PriceFilter = {}): Promise<MandiPrice[]> {
  await delay(220);
  let rows = [...MANDI_PRICES];

  const search = filter.search?.trim().toLowerCase();
  if (search) {
    rows = rows.filter((r) =>
      [r.cropName, r.mandi, r.district, r.state].join(' ').toLowerCase().includes(search),
    );
  }
  if (filter.cropName && filter.cropName !== 'all') {
    rows = rows.filter((r) => r.cropName === filter.cropName);
  }
  if (filter.state && filter.state !== 'all') {
    rows = rows.filter((r) => r.state === filter.state);
  }

  switch (filter.sort) {
    case 'price-low':
      rows.sort((a, b) => a.modalPrice - b.modalPrice);
      break;
    case 'change':
      rows.sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent));
      break;
    default:
      rows.sort((a, b) => b.modalPrice - a.modalPrice);
  }

  return rows;
}

export function getCropNamesWithPrices(): string[] {
  return Array.from(new Set(MANDI_PRICES.map((p) => p.cropName))).sort();
}

export async function getPriceTrendSeries(cropName: string): Promise<PriceHistoryPoint[]> {
  await delay(150);
  return generatePriceHistory(cropName);
}

export function computeStats(series: PriceHistoryPoint[]): PriceStats {
  const prices = series.map((p) => p.price);
  const latest = prices[prices.length - 1] ?? 0;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const avg = Math.round(prices.reduce((sum, p) => sum + p, 0) / Math.max(prices.length, 1));
  return { latest, min, max, avg };
}

export async function getTopMovers(count = 5): Promise<MandiPrice[]> {
  await delay(200);
  return [...MANDI_PRICES]
    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
    .slice(0, count);
}
