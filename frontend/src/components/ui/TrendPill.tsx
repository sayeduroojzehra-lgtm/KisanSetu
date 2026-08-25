import type { ReactNode } from 'react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

export default function TrendPill({ percent }: { percent: number }) {
  if (Math.abs(percent) < 0.05) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
        <Minus size={13} /> 0%
      </span>
    );
  }
  const up = percent > 0;
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold ${
        up ? 'text-brand-700' : 'text-red-600'
      }`}
    >
      {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
      {up ? '+' : ''}
      {percent.toFixed(1)}%
    </span>
  );
}

export function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }): ReactNode {
  if (trend === 'up') return <TrendingUp size={14} className="text-brand-700" />;
  if (trend === 'down') return <TrendingDown size={14} className="text-red-600" />;
  return <Minus size={14} className="text-stone-400" />;
}
