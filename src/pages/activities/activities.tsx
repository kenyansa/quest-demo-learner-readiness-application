import ActivityItem from '@/components/dashboard/activity-item';
import { sortActivitiesByPriorityThenDueDate } from '@/utils/utils';
import { activities } from '@/utils/mock';

export default function Activities() {
  const sorted = [...activities].sort(sortActivitiesByPriorityThenDueDate);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-4">
      <header>
        <h1 className="text-xl font-semibold text-blue-900 sm:text-2xl">Activities</h1>
        <p className="mt-1 text-sm text-slate-600">
          Start with deadlines, then pick something that helps you grow.
        </p>
      </header>

      {sorted.length === 0 ? (
        <p className="text-sm text-slate-600">You have no activities right now.</p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((activity) => (
            <li key={activity.id}>
              <ActivityItem activity={activity} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
