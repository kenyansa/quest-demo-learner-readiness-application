import { Link } from 'react-router-dom';
import { iconsRecord } from '@/constants/icons-record';
import type { Activity } from '@/types/activity';
import { sortActivitiesByPriorityThenDueDate } from '@/utils/utils';
import ActivityItem from './activity-item';

const MAX_ITEMS = 3;

interface UpNextCardProps {
  activities: Activity[];
}

export default function UpNextCard({ activities }: UpNextCardProps) {
  const Clock = iconsRecord.upNext;
  const upNext = [...activities].sort(sortActivitiesByPriorityThenDueDate).slice(0, MAX_ITEMS);

  return (
    <section className="rounded-xl bg-white p-3 shadow-sm">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-slate-500" />
          <h2 className="text-[13px] font-semibold text-blue-900">Up next</h2>
        </div>

        <Link
          to="/activities"
          className="inline-flex min-h-11 items-center px-2 text-xs font-medium text-blue-900 hover:underline"
        >
          View all
          <span className="sr-only">&nbsp;activities</span>
        </Link>
      </header>

      <ul className="space-y-2">
        {upNext.map((activity) => (
          <li key={activity.id}>
            <ActivityItem activity={activity} />
          </li>
        ))}
      </ul>
    </section>
  );
}
