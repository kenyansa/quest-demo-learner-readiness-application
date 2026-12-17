import type { SkillId } from './readiness';

export type ActivityStatus = 'recommended' | 'optional' | 'deadline';

export interface Activity {
  id: string;
  title: string;
  skill: SkillId;
  durationMinutes: number | null;
  status: ActivityStatus;
  dueDate: string | null;
  description: string;
}

export interface ActivitiesData {
  activities: Activity[];
}
