import type { SkillId } from './readiness';

export interface Activity {
  id: string;
  title: string;
  skill: SkillId;
  durationMinutes: number;
  /** An ISO date makes the activity a deadline. */
  dueDate: string | null;
  description: string;
  steps: string[];
}
