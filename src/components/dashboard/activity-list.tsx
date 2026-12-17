import type { Activity } from '@/types/activity';
import ActivityCard from './activity-card';

interface ActivityListProps {
  activities: Activity[];
  doneIds: string[];
  onComplete: (activity: Activity) => void;
  onUndo: (activity: Activity) => void;
}

export default function ActivityList({ activities, doneIds, ...actions }: ActivityListProps) {
  return (
    <ul className="space-y-2">
      {activities.map((activity) => (
        <li key={activity.id}>
          <ActivityCard
            activity={activity}
            isDone={doneIds.includes(activity.id)}
            {...actions}
          />
        </li>
      ))}
    </ul>
  );
}
