import { Link } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';
import { skillMeta } from '@/lib/skill-meta';
import type { ReadinessSkill } from '@/types/readiness';
import { cn } from '@/utils/utils';

interface SkillRowProps {
  skill: ReadinessSkill;
}

export default function SkillRow({ skill }: SkillRowProps) {
  const meta = skillMeta[skill.id];
  const Icon = meta.icon;

  return (
    <Link
      to={`/skills/${skill.id}`}
      className="block rounded-lg px-2.5 py-2 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
      aria-label={`View details for ${skill.label}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-7 w-7 rounded-md flex items-center justify-center bg-slate-100 shrink-0">
            <Icon className={cn('h-3.5 w-3.5', meta.iconClass)} />
          </div>

          <p className="text-[13px] font-medium text-slate-900 truncate leading-snug">
            {skill.label}
          </p>
        </div>

        <span className="text-[13px] font-semibold text-slate-900 shrink-0">{skill.score}%</span>
      </div>

      <Progress value={skill.score} className="mt-1.5" barClassName={meta.barClass} />
    </Link>
  );
}
