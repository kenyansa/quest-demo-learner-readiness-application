import * as React from 'react';
import { cn } from '@/utils/utils';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  barClassName?: string;
}

export function Progress({ value, className, barClassName = 'bg-navy', ...props }: ProgressProps) {
  const v = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn('h-2 w-full rounded-full bg-slate-200 overflow-hidden', className)}
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
    >
      <div
        className={cn('h-full rounded-full transition-all duration-500', barClassName)}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}
