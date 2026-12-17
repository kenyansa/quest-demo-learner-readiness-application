import { Card, CardContent } from '@/components/ui/card';
import { useCompletedActivities } from '@/hooks/use-completed-activities';
import { useGoal } from '@/hooks/use-goal';
import { usePageTitle } from '@/hooks/use-page-title';
import { gradeLabel, schoolStage } from '@/lib/grade';
import { activities, readiness } from '@/utils/mock';
import { formatMonthYear } from '@/utils/utils';

export default function Profile() {
  usePageTitle('Profile');
  const { learner } = readiness;
  const { goal } = useGoal();
  const { doneIds } = useCompletedActivities();
  const doneCount = activities.filter(({ id }) => doneIds.includes(id)).length;

  const details = [
    { label: 'Name', value: learner.name },
    { label: 'Grade', value: gradeLabel(learner.grade) },
    { label: 'School stage', value: schoolStage(learner.grade) },
    { label: 'Grade ends', value: formatMonthYear(learner.gradeEndsOn) },
    { label: 'After school', value: goal.label },
    { label: 'Activities done', value: `${doneCount} of ${activities.length}` },
  ];

  return (
    <Card className="mx-auto w-full max-w-3xl">
      <CardContent className="p-6 sm:p-8">
        <h1 className="mb-6 text-3xl font-bold text-navy">Profile</h1>

        <dl className="space-y-4">
          {details.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 p-4"
            >
              <dt className="font-medium text-slate-900">{label}</dt>
              <dd className="text-sm text-slate-600">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
