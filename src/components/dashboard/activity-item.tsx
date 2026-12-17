import { Link } from 'react-router-dom';
import { Badge, type BadgeVariant } from '@/components/ui/badge';
import { skillMeta } from '@/lib/skill-meta';
import type { Activity, ActivityStatus } from '@/types/activity';
import { cn, formatDueDate } from '@/utils/utils';

const statusBadge: Record<ActivityStatus, { label: string; variant: BadgeVariant }> = {
  deadline: { label: 'Deadline', variant: 'danger' },
  recommended: { label: 'Recommended', variant: 'warning' },
  optional: { label: 'Optional', variant: 'default' },
};

function getTimingText({ status, dueDate, durationMinutes }: Activity) {
  if (status === 'deadline' && dueDate) return `Due ${formatDueDate(dueDate)}`;
  return durationMinutes ? `${durationMinutes} min` : null;
}

export default function ActivityItem({ activity }: { activity: Activity }) {
  const { icon: Icon, iconClass, tintClass } = skillMeta[activity.skill];
  const badge = statusBadge[activity.status];
  const timing = getTimingText(activity);

  return (
    <Link
      to={`/skills/${activity.skill}`}
      className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 transition hover:bg-slate-50 hover:shadow-sm"
    >
      <div className={cn('mt-0.5 shrink-0 rounded-md p-1.5', tintClass)}>
        <Icon className={cn('h-4 w-4', iconClass)} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="text-[13px] font-medium leading-snug text-blue-900">{activity.title}</p>
          <Badge variant={badge.variant} className="leading-none">
            {badge.label}
          </Badge>
        </div>

        <p className="mt-0.5 text-xs leading-snug text-slate-700">{activity.description}</p>
        {timing && <p className="mt-1 text-xs text-slate-700">{timing}</p>}
      </div>
    </Link>
  );
}
