import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export default function Card({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-stone-200 bg-white shadow-card',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
