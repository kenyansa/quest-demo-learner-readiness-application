import { Link } from 'react-router-dom';
import { iconsRecord } from '@/constants/icons-record';
import type { SkillFit } from '@/lib/goal-fit';
import type { Activity } from '@/types/activity';
import type { Goal } from '@/types/goal';
import ActivityCard from './activity-card';

interface NextMoveProps {
  focus: SkillFit;
  goal: Goal;
  activity?: Activity;
  onComplete: (activity: Activity) => void;
  onUndo: (activity: Activity) => void;
}

export default function NextMove({ focus, goal, activity, ...actions }: NextMoveProps) {
  const { skill, gap, target } = focus;
  const Arrow = iconsRecord.arrowRight;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <p className="text-xs font-medium text-slate-600">Your next move</p>
      <h2 className="mt-1 text-xl font-bold leading-snug text-navy">
        {gap > 0 ? `Focus on ${skill.label}` : `You’ve reached every ${goal.shortLabel} target`}
      </h2>
      <p className="mt-1 text-sm text-slate-700">
        {gap > 0
          ? `You’re at ${skill.score}%, and the goal for ${goal.shortLabel} is ${target}%. This is the best place to start.`
          : `Keep ${skill.label} growing, or pick a new goal to aim for.`}
      </p>

      <div className="mt-4">
        {activity ? (
          <ActivityCard key={activity.id} activity={activity} defaultOpen {...actions} />
        ) : (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
            You’ve done every {skill.label} activity. Great effort! Try one from your list next.
          </p>
        )}
      </div>

      <Link
        to={`/skills/${skill.id}`}
        className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-navy hover:underline"
      >
        See what makes up {skill.label}
        <Arrow className="h-4 w-4" aria-hidden />
      </Link>
    </section>
  );
}
