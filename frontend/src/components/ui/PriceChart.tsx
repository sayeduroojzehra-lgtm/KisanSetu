import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { PriceHistoryPoint } from '../../types';

interface PriceChartProps {
  data: PriceHistoryPoint[];
  height?: number;
}

export default function PriceChart({ data, height = 260 }: PriceChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="ksChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#257f3c" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#257f3c" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(v: string) => v.slice(5)}
            tick={{ fontSize: 11, fill: '#78716c' }}
            axisLine={{ stroke: '#d6d3d1' }}
            tickLine={false}
            minTickGap={40}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fontSize: 11, fill: '#78716c' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${v}`)}
            width={44}
          />
          <Tooltip
            formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Modal price']}
            labelStyle={{ fontWeight: 600 }}
            contentStyle={{
              borderRadius: 12,
              border: '1px solid #e7e5e4',
              boxShadow: '0 8px 24px -12px rgba(28,81,44,0.25)',
              fontSize: 12,
            }}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#1f6533"
            strokeWidth={2.2}
            fill="url(#ksChartFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
