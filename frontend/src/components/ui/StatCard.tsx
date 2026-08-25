import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Tone = 'green' | 'amber' | 'blue' | 'red';

const TONE_CLASSES: Record<Tone, string> = {
  green: 'bg-brand-50 text-brand-700',
  amber: 'bg-harvest-100 text-harvest-700',
  blue: 'bg-sky-50 text-sky-600',
  red: 'bg-red-50 text-red-600',
};

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  sub?: string;
  tone?: Tone;
}

export default function StatCard({ icon, label, value, sub, tone = 'green' }: StatCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-card">
      <div className={cn('rounded-lg p-2', TONE_CLASSES[tone])}>{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</p>
        <p className="mt-0.5 truncate font-display text-2xl font-semibold text-stone-900">{value}</p>
        {sub && <p className="text-xs text-stone-500">{sub}</p>}
      </div>
    </div>
  );
}
