import * as React from 'react';
import { cn } from '@/utils/utils';

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  /** Draws a marker at this point on the track. */
  target?: number;
  barClassName?: string;
}

export function Progress({
  value,
  target,
  className,
  barClassName = 'bg-navy',
  ...props
}: ProgressProps) {
  return (
    <div
      className={cn('relative h-2 w-full rounded-full bg-slate-200', className)}
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamp(value)}
    >
      <div
        className={cn('h-full rounded-full transition-all duration-500', barClassName)}
        style={{ width: `${clamp(value)}%` }}
      />
      {target !== undefined && (
        <span
          className="absolute -top-1 h-4 w-1 -translate-x-1/2 rounded-full bg-dark-blue ring-2 ring-white transition-[left] duration-500"
          style={{ left: `${clamp(target)}%` }}
        />
      )}
    </div>
  );
}
