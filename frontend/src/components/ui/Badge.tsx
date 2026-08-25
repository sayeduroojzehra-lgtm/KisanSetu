import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Tone = 'green' | 'amber' | 'red' | 'blue' | 'gray' | 'purple';

const TONE_CLASSES: Record<Tone, string> = {
  green: 'bg-brand-100 text-brand-800 border-brand-200',
  amber: 'bg-harvest-100 text-harvest-800 border-harvest-200',
  red: 'bg-red-50 text-red-700 border-red-200',
  blue: 'bg-sky-50 text-sky-700 border-sky-200',
  gray: 'bg-stone-100 text-stone-600 border-stone-200',
  purple: 'bg-violet-50 text-violet-700 border-violet-200',
};

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

export default function Badge({ tone = 'green', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
