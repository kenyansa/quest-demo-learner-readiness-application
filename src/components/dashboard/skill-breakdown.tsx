import { useState } from 'react';
import { sortFits, type SkillFit, type SkillOrder } from '@/lib/goal-fit';
import { cn } from '@/utils/utils';
import SkillRow from './skill-row';

const orderOptions: { value: SkillOrder; label: string }[] = [
  { value: 'strongest', label: 'Strongest first' },
  { value: 'focus', label: 'Focus first' },
];

interface SkillBreakdownProps {
  fits: SkillFit[];
}

export default function SkillBreakdown({ fits }: SkillBreakdownProps) {
  const [order, setOrder] = useState<SkillOrder>('strongest');

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <header>
        <h2 className="text-xl font-bold text-navy">Your strengths and growth areas</h2>
        <p className="mt-1 text-sm text-slate-700">The dark marker shows your goal. Choose a skill to look closer.</p>
      </header>

      {fits.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">Your skill scores will show up here soon.</p>
      ) : (
        <>
          <div
            role="group"
            aria-label="Sort skills"
            className="mt-3 flex gap-1 rounded-lg bg-slate-100 p-1 sm:w-fit"
          >
            {orderOptions.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={order === value}
                onClick={() => setOrder(value)}
                className={cn(
                  'min-h-11 flex-1 whitespace-nowrap rounded-md px-4 text-xs font-medium transition',
                  order === value
                    ? 'bg-white text-navy shadow-sm'
                    : 'text-slate-600 hover:text-navy'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <ul className="mt-4 space-y-4">
            {sortFits(fits, order).map((fit) => (
              <li key={fit.skill.id}>
                <SkillRow fit={fit} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
