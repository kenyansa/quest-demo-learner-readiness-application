import ActivityList from '@/components/dashboard/activity-list';
import CompletionNotice from '@/components/dashboard/completion-notice';
import { useCompletedActivities } from '@/hooks/use-completed-activities';
import { useGoal } from '@/hooks/use-goal';
import { usePageTitle } from '@/hooks/use-page-title';
import { planActivities } from '@/lib/activities';
import { compareToGoal, findFocus } from '@/lib/goal-fit';
import { activities, readiness } from '@/utils/mock';

export default function Activities() {
  usePageTitle('Activities');
  const { goal } = useGoal();
  const { doneIds, justDone, complete, undo, dismiss } = useCompletedActivities();

  const focus = findFocus(compareToGoal(readiness.skills, goal));
  const plan = planActivities(activities, { focusSkillId: focus?.skill.id, doneIds });

  const groups = [
    { title: 'Deadlines', hint: 'Do these first.', items: plan.deadlines },
    {
      title: 'Picked for your goal',
      hint: `These grow ${focus?.skill.label}, your focus for ${goal.shortLabel}.`,
      items: plan.forFocus,
    },
    { title: 'More to try', hint: 'Good for any goal.', items: plan.more },
    {
      title: 'Done',
      hint: 'Doing activities builds the skill. Your scores change when your school updates them.',
      items: plan.done,
    },
  ].filter(({ items }) => items.length > 0);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-navy">Activities</h1>
        <p className="mt-1 text-sm text-slate-700">
          {plan.done.length} of {activities.length} done. Open one to see the steps.
        </p>
      </header>

      {groups.map(({ title, hint, items }) => (
        <section key={title}>
          <h2 className="text-xl font-bold text-navy">{title}</h2>
          <p className="mb-3 mt-0.5 text-sm text-slate-700">{hint}</p>
          <ActivityList
            activities={items}
            doneIds={doneIds}
            onComplete={complete}
            onUndo={undo}
          />
        </section>
      ))}

      {justDone && <CompletionNotice activity={justDone} onUndo={undo} onDismiss={dismiss} />}
    </div>
  );
}
