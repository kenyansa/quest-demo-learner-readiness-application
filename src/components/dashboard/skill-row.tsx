import { Link } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';
import type { SkillFit } from '@/lib/goal-fit';
import { skillMeta } from '@/lib/skill-meta';
import { cn } from '@/utils/utils';
import FitBadge from './fit-badge';

export default function SkillRow({ fit }: { fit: SkillFit }) {
  const { skill, target, gap, isOnTarget } = fit;
  const { icon: Icon, iconClass, tintClass } = skillMeta[skill.id];

  return (
    <Link
      to={`/skills/${skill.id}`}
      className="-mx-2 block rounded-lg p-2 transition hover:bg-slate-50"
    >
      <div className="flex items-center gap-3">
        <span className={cn('shrink-0 rounded-lg p-2', tintClass)}>
          <Icon className={cn('h-4 w-4', iconClass)} aria-hidden />
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-sm font-medium text-slate-900">{skill.label}</p>
          <FitBadge gap={gap} />
        </div>
        <p className="shrink-0 text-right text-sm font-semibold text-slate-900">
          {skill.score}%
          <span className="block text-xs font-normal text-slate-600">goal {target}%</span>
        </p>
      </div>

      <Progress
        value={skill.score}
        target={target}
        className="mt-3"
        barClassName={isOnTarget ? 'bg-emerald-600' : 'bg-navy'}
        aria-hidden
      />
    </Link>
  );
}
