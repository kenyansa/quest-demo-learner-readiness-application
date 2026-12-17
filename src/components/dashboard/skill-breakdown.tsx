import { useState } from 'react';
import { sortSkills, type SkillOrder } from '@/lib/sort-skills';
import type { ReadinessSkill } from '@/types/readiness';
import { cn } from '@/utils/utils';
import SkillRow from './skill-row';

const orderOptions: { value: SkillOrder; label: string }[] = [
  { value: 'strongest', label: 'Strongest first' },
  { value: 'focus', label: 'Focus first' },
];

interface SkillBreakdownProps {
  skills: ReadinessSkill[];
}

export default function SkillBreakdown({ skills }: SkillBreakdownProps) {
  const [order, setOrder] = useState<SkillOrder>('strongest');

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
      <header>
        <h2 className="text-sm font-semibold text-slate-900">Your strengths and growth areas</h2>
        <p className="mt-0.5 text-xs text-slate-500">Choose a skill to see your next steps</p>
      </header>

      {skills.length === 0 ? (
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
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-slate-600 hover:text-blue-900'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <ul className="mt-3 space-y-3">
            {sortSkills(skills, order).map((skill) => (
              <li key={skill.id}>
                <SkillRow skill={skill} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
