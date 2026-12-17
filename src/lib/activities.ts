import type { Activity } from '@/types/activity';
import type { SkillId } from '@/types/readiness';
import { toLocalIsoDate } from '@/utils/utils';

export interface ActivityPlan {
  deadlines: Activity[];
  forFocus: Activity[];
  more: Activity[];
  done: Activity[];
}

interface PlanOptions {
  focusSkillId?: SkillId;
  doneIds: string[];
}

/** Puts each activity in exactly one group, so nothing is listed twice. */
export function planActivities(
  activities: Activity[],
  { focusSkillId, doneIds }: PlanOptions
): ActivityPlan {
  const plan: ActivityPlan = { deadlines: [], forFocus: [], more: [], done: [] };

  for (const activity of activities) {
    if (doneIds.includes(activity.id)) plan.done.push(activity);
    else if (activity.dueDate) plan.deadlines.push(activity);
    else if (activity.skill === focusSkillId) plan.forFocus.push(activity);
    else plan.more.push(activity);
  }

  plan.deadlines.sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));
  return plan;
}

/** A deadline is overdue from the day after its due date, in the learner's own timezone. */
export function isOverdue({ dueDate }: Activity, now = new Date()) {
  return dueDate !== null && dueDate < toLocalIsoDate(now);
}
