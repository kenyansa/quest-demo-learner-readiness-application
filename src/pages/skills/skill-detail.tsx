import { Link, useParams } from 'react-router-dom';
import ActivityList from '@/components/dashboard/activity-list';
import CompletionNotice from '@/components/dashboard/completion-notice';
import FitBadge from '@/components/dashboard/fit-badge';
import MessagePage from '@/components/message-page';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { iconsRecord } from '@/constants/icons-record';
import { useCompletedActivities } from '@/hooks/use-completed-activities';
import { useGoal } from '@/hooks/use-goal';
import { usePageTitle } from '@/hooks/use-page-title';
import { planActivities } from '@/lib/activities';
import { compareToGoal, type SkillFit } from '@/lib/goal-fit';
import { skillMeta } from '@/lib/skill-meta';
import type { Goal } from '@/types/goal';
import { activities, readiness } from '@/utils/mock';
import { cn } from '@/utils/utils';

export default function SkillDetail() {
  const { skillId } = useParams();
  const { goal } = useGoal();
  const fit = compareToGoal(readiness.skills, goal).find(({ skill }) => skill.id === skillId);

  if (!fit) {
    return (
      <MessagePage
        title="Skill not found"
        message="We couldn’t find that skill. Your dashboard lists them all."
      />
    );
  }

  return <SkillView fit={fit} goal={goal} />;
}

function SkillView({ fit, goal }: { fit: SkillFit; goal: Goal }) {
  const { skill, target, gap, isOnTarget } = fit;
  usePageTitle(skill.label);
  const { doneIds, justDone, complete, undo, dismiss } = useCompletedActivities();

  const { icon: Icon, iconClass, tintClass } = skillMeta[skill.id];
  const Back = iconsRecord.arrowLeft;
  const areas = [...skill.areas].sort((a, b) => a.score - b.score);
  const plan = planActivities(
    activities.filter((activity) => activity.skill === skill.id),
    { doneIds }
  );

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <header>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-navy hover:underline"
        >
          <Back className="h-4 w-4" aria-hidden />
          Dashboard
        </Link>
        <div className="mt-1 flex items-center gap-3">
          <span className={cn('rounded-xl p-2.5', tintClass)}>
            <Icon className={cn('h-6 w-6', iconClass)} aria-hidden />
          </span>
          <h1 className="text-3xl font-bold text-navy">{skill.label}</h1>
        </div>
        <p className="mt-2 text-sm text-slate-700">{skill.description}</p>
      </header>

      <Card>
        <CardContent className="space-y-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-5xl font-semibold text-slate-900">{skill.score}%</p>
            <FitBadge gap={gap} />
          </div>
          <Progress
            value={skill.score}
            target={target}
            barClassName={isOnTarget ? 'bg-emerald-600' : 'bg-navy'}
            aria-label={`${skill.label} score`}
          />
          <p className="text-sm text-slate-700">
            {isOnTarget
              ? `You’ve reached the ${goal.shortLabel} goal of ${target}%. Keep it up.`
              : `The goal for ${goal.shortLabel} is ${target}%. Every activity below helps you get there.`}
          </p>
        </CardContent>
      </Card>

      {areas.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-navy">What makes up your score</h2>
          <p className="mt-0.5 text-sm text-slate-700">
            Start with {areas[0].label.toLowerCase()}. It has the most room to grow.
          </p>
          <ul className="mt-4 space-y-4">
            {areas.map(({ label, score }) => (
              <li key={label}>
                <p className="flex justify-between text-sm">
                  <span className="text-slate-900">{label}</span>
                  <span className="font-semibold text-slate-900">{score}%</span>
                </p>
                <Progress value={score} className="mt-1.5" aria-hidden />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-bold text-navy">Ways to grow</h2>
        <ActivityList
          activities={[...plan.deadlines, ...plan.more, ...plan.done]}
          doneIds={doneIds}
          onComplete={complete}
          onUndo={undo}
        />
      </section>

      {justDone && <CompletionNotice activity={justDone} onUndo={undo} onDismiss={dismiss} />}
    </div>
  );
}
