import { Link } from 'react-router-dom';
import ActivityList from '@/components/dashboard/activity-list';
import CompletionNotice from '@/components/dashboard/completion-notice';
import NextMove from '@/components/dashboard/next-move';
import ReadinessHero from '@/components/dashboard/readiness-hero';
import SkillBreakdown from '@/components/dashboard/skill-breakdown';
import { useCompletedActivities } from '@/hooks/use-completed-activities';
import { useGoal } from '@/hooks/use-goal';
import { usePageTitle } from '@/hooks/use-page-title';
import { planActivities } from '@/lib/activities';
import { compareToGoal, findFocus } from '@/lib/goal-fit';
import { activities, goals, readiness } from '@/utils/mock';

const MAX_UP_NEXT = 3;

export default function Dashboard() {
  usePageTitle('Dashboard');
  const { goal, setGoal } = useGoal();
  const { doneIds, justDone, complete, undo, dismiss } = useCompletedActivities();

  const fits = compareToGoal(readiness.skills, goal);
  const focus = findFocus(fits);
  const plan = planActivities(activities, { focusSkillId: focus?.skill.id, doneIds });
  const [nextActivity, ...otherFocusActivities] = plan.forFocus;
  const upNext = [...plan.deadlines, ...otherFocusActivities, ...plan.more].slice(0, MAX_UP_NEXT);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 sm:space-y-6">
      <ReadinessHero
        learner={readiness.learner}
        overall={readiness.overallReadiness}
        fits={fits}
        goal={goal}
        goals={goals}
        onGoalChange={setGoal}
      />

      <div className="grid items-start gap-4 sm:gap-6 lg:grid-cols-2">
        {focus && (
          <NextMove
            focus={focus}
            goal={goal}
            activity={nextActivity}
            onComplete={complete}
            onUndo={undo}
          />
        )}
        <SkillBreakdown fits={fits} />
      </div>

      <section>
        <header className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-navy">Up next</h2>
          <Link
            to="/activities"
            className="inline-flex min-h-11 items-center text-sm font-medium text-navy hover:underline"
          >
            View all<span className="sr-only">&nbsp;activities</span>
          </Link>
        </header>
        {upNext.length > 0 ? (
          <ActivityList
            activities={upNext}
            doneIds={doneIds}
            onComplete={complete}
            onUndo={undo}
          />
        ) : (
          <p className="text-sm text-slate-700">You’re all caught up. Well done!</p>
        )}
      </section>

      {justDone && <CompletionNotice activity={justDone} onUndo={undo} onDismiss={dismiss} />}
    </div>
  );
}
