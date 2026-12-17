import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { iconsRecord } from '@/constants/icons-record';
import { isOverdue } from '@/lib/activities';
import { skillMeta } from '@/lib/skill-meta';
import type { Activity } from '@/types/activity';
import { cn, formatDueDate } from '@/utils/utils';

interface ActivityCardProps {
  activity: Activity;
  isDone?: boolean;
  defaultOpen?: boolean;
  onComplete: (activity: Activity) => void;
  onUndo: (activity: Activity) => void;
}

export default function ActivityCard({
  activity,
  isDone = false,
  defaultOpen = false,
  onComplete,
  onUndo,
}: ActivityCardProps) {
  const { icon: Icon, iconClass, tintClass } = skillMeta[activity.skill];
  const Chevron = iconsRecord.chevronDown;

  return (
    <details
      open={defaultOpen}
      className="group rounded-xl border border-slate-200 bg-white open:shadow-sm"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 rounded-xl p-3 hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
        <span className={cn('shrink-0 rounded-lg p-2', tintClass)}>
          <Icon className={cn('h-4 w-4', iconClass)} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-snug text-navy">
            {activity.title}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <TimingBadge activity={activity} isDone={isDone} />
            {activity.durationMinutes} min
          </span>
        </span>
        <Chevron
          className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>

      <div className="px-3 pb-3 sm:pl-14">
        <p className="text-sm text-slate-700">{activity.description}</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-700 marker:font-semibold marker:text-navy">
          {activity.steps.map((step) => (
            <li key={step} className="pl-1">
              {step}
            </li>
          ))}
        </ol>
        <Button
          className="mt-4 w-full sm:w-auto"
          variant={isDone ? 'secondary' : 'primary'}
          onClick={() => (isDone ? onUndo(activity) : onComplete(activity))}
        >
          {isDone ? 'Move back to my list' : 'Mark as done'}
        </Button>
      </div>
    </details>
  );
}

function TimingBadge({ activity, isDone }: { activity: Activity; isDone: boolean }) {
  if (isDone) return <Badge variant="success">Done</Badge>;
  if (!activity.dueDate) return null;

  const date = formatDueDate(activity.dueDate);
  return isOverdue(activity) ? (
    <Badge variant="danger">Was due {date}. Ask your teacher</Badge>
  ) : (
    <Badge variant="warning">Due {date}</Badge>
  );
}
