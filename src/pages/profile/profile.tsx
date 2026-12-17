import { Card, CardContent } from '@/components/ui/card';
import { gradeLabel, schoolStage } from '@/lib/grade';
import { formatMonthYear } from '@/utils/utils';
import { readiness } from '@/utils/mock';

export default function Profile() {
  const { learner } = readiness;

  const details = [
    { label: 'Name', value: learner.name },
    { label: 'Grade', value: gradeLabel(learner.grade) },
    { label: 'School stage', value: schoolStage(learner.grade) },
    { label: 'Grade ends', value: formatMonthYear(learner.gradeEndsOn) },
  ];

  return (
    <Card className="mx-auto w-full max-w-4xl">
      <CardContent className="p-6 sm:p-8">
        <h1 className="mb-6 text-xl font-semibold text-blue-900 sm:text-2xl">Profile</h1>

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
