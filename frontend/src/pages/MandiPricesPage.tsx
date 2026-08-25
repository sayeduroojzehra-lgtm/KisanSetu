import { useCallback, useEffect, useMemo, useState } from 'react';
import { BarChart3, Search, TrendingDown, TrendingUp } from 'lucide-react';
import type { MandiPrice, PriceHistoryPoint, PriceStats } from '../types';
import {
  computeStats,
  getCropNamesWithPrices,
  getMandiPrices,
  getPriceTrendSeries,
} from '../services/priceService';
import { DISTRICT_CLIMATE } from '../data/weather';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import PriceChart from '../components/ui/PriceChart';
import Select from '../components/ui/Select';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import { formatCurrency, formatDate } from '../utils/format';

const STATES = Array.from(new Set(DISTRICT_CLIMATE.map((d) => d.state))).sort();
const CROP_NAMES = getCropNamesWithPrices();

export default function MandiPricesPage() {
  const [rows, setRows] = useState<MandiPrice[] | null>(null);
  const [search, setSearch] = useState('');
  const [cropName, setCropName] = useState('all');
  const [stateName, setStateName] = useState('all');
  const [sort, setSort] = useState<'price-high' | 'price-low' | 'change'>('change');

  const [chartCrop, setChartCrop] = useState<MandiPrice | null>(null);
  const [series, setSeries] = useState<PriceHistoryPoint[] | null>(null);
  const [stats, setStats] = useState<PriceStats | null>(null);

  const load = useCallback(async () => {
    setRows(null);
    const data = await getMandiPrices({ search, cropName, state: stateName, sort });
    setRows(data);
  }, [search, cropName, stateName, sort]);

  useEffect(() => {
    void load();
  }, [load]);

  const openChart = async (row: MandiPrice) => {
    setChartCrop(row);
    setSeries(null);
    setStats(null);
    const points = await getPriceTrendSeries(row.cropName);
    setSeries(points);
    setStats(computeStats(points));
  };

  const bestByCrop = useMemo(() => {
    if (!rows) return new Map<string, number>();
    const best = new Map<string, number>();
    for (const r of rows) {
      const current = best.get(r.cropName);
      if (current === undefined || r.modalPrice > current) {
        best.set(r.cropName, r.modalPrice);
      }
    }
    return best;
  }, [rows]);

  const summary = useMemo(() => {
    if (!rows || rows.length === 0) return null;
    const gainer = rows.reduce((a, b) =>
      b.changePercent > a.changePercent ? b : a,
    );
    const faller = rows.reduce((a, b) =>
      b.changePercent < a.changePercent ? b : a,
    );
    return { gainer, faller };
  }, [rows]);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Live Mandi Prices
          </h1>
          <p className="mt-2 max-w-xl text-stone-600">
            Modal prices per quintal from major mandis, refreshed daily. Click any row for its
            30-day trend chart.
          </p>
        </div>
        {summary && (
          <div className="flex flex-wrap gap-3">
            <Card className="flex items-center gap-3 px-4 py-3">
              <span className="rounded-lg bg-brand-50 p-2 text-brand-700">
                <TrendingUp size={18} />
              </span>
              <div>
                <p className="text-xs text-stone-500">Top gainer</p>
                <p className="text-sm font-semibold text-stone-800">
                  {summary.gainer.cropName}{' '}
                  <span className="font-normal text-brand-700">
                    +{summary.gainer.changePercent.toFixed(1)}%
                  </span>
                </p>
              </div>
            </Card>
            <Card className="flex items-center gap-3 px-4 py-3">
              <span className="rounded-lg bg-red-50 p-2 text-red-600">
                <TrendingDown size={18} />
              </span>
              <div>
                <p className="text-xs text-stone-500">Top faller</p>
                <p className="text-sm font-semibold text-stone-800">
                  {summary.faller.cropName}{' '}
                  <span className="font-normal text-red-600">
                    {summary.faller.changePercent.toFixed(1)}%
                  </span>
                </p>
              </div>
            </Card>
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-card md:grid-cols-4">
        <Input
          placeholder="Search crop or mandi…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search prices"
        />
        <Select value={cropName} onChange={(e) => setCropName(e.target.value)} aria-label="Filter by crop">
          <option value="all">All commodities</option>
          {CROP_NAMES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Select
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          aria-label="Filter by state"
        >
          <option value="all">All states</option>
          {STATES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort prices">
          <option value="change">Biggest movers first</option>
          <option value="price-high">Highest price first</option>
          <option value="price-low">Lowest price first</option>
        </Select>
      </div>

      {!rows ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : rows.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<Search size={26} />}
            title="No arrivals match your filters"
            description="Try a different commodity or state — price data covers the last market day."
          />
        </div>
      ) : (
        <Card className="mt-8 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/70 text-xs font-semibold uppercase tracking-wider text-stone-500">
                  <th className="px-5 py-3.5">Commodity</th>
                  <th className="px-5 py-3.5">Mandi</th>
                  <th className="px-5 py-3.5">Min</th>
                  <th className="px-5 py-3.5">Max</th>
                  <th className="px-5 py-3.5">Modal (₹/{'quintal'})</th>
                  <th className="px-5 py-3.5">Change</th>
                  <th className="px-5 py-3.5">Updated</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const isBest = bestByCrop.get(r.cropName) === r.modalPrice;
                  return (
                    <tr
                      key={r.id}
                      onClick={() => void openChart(r)}
                      className="cursor-pointer border-b border-stone-100 transition-colors last:border-0 hover:bg-brand-50/40"
                    >
                      <td className="px-5 py-3.5">
                        <span className="font-semibold text-stone-900">{r.cropName}</span>
                        {isBest && (
                          <Badge tone="amber" className="ml-2">
                            Best rate
                          </Badge>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-stone-600">
                        {r.mandi}
                        <span className="block text-xs text-stone-400">
                          {r.district}, {r.state}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-stone-600">
                        ₹{r.minPrice.toLocaleString('en-IN')}
                      </td>
                      <td className="px-5 py-3.5 text-stone-600">
                        ₹{r.maxPrice.toLocaleString('en-IN')}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="font-display text-base font-bold text-stone-900">
                          {formatCurrency(r.modalPrice)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        {r.trend === 'up' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
                            <TrendingUp size={14} /> +{r.changePercent.toFixed(1)}%
                          </span>
                        )}
                        {r.trend === 'down' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-red-600">
                            <TrendingDown size={14} /> {r.changePercent.toFixed(1)}%
                          </span>
                        )}
                        {r.trend === 'stable' && (
                          <span className="text-stone-500">{r.changePercent.toFixed(1)}%</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-stone-500">{formatDate(r.updatedOn)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        open={!!chartCrop}
        onClose={() => setChartCrop(null)}
        title={chartCrop ? `${chartCrop.cropName} · ${chartCrop.mandi}` : ''}
        description="Indicative 30-day modal price trend (demo dataset)"
        maxWidthClass="max-w-2xl"
      >
        {!series || !stats ? (
          <div className="flex h-56 items-center justify-center">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['Latest', stats.latest],
                ['30-day avg', stats.avg],
                ['Low', stats.min],
                ['High', stats.max],
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-xl bg-stone-50 px-3 py-2.5">
                  <p className="text-xs text-stone-500">{label}</p>
                  <p className="font-display text-lg font-bold text-stone-900">
                    {formatCurrency(value as number)}
                  </p>
                </div>
              ))}
            </div>
            <PriceChart data={series} />
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-harvest-50 p-3 text-xs leading-relaxed text-harvest-800">
              <BarChart3 size={16} className="mt-0.5 shrink-0" />
              Selling tip: modal price is what most lots fetch at this mandi today. Compare with the
              marketplace before accepting a buyer's bid.
            </div>
          </>
        )}
      </Modal>

      <p className="mt-6 text-xs text-stone-400">
        Demo dataset for illustration · In production this feed connects to AGMARKNET / e-NAM APIs.
      </p>
    </div>
  );
}
