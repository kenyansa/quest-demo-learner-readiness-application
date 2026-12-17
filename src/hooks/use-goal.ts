import { useSyncExternalStore } from 'react';
import { createPersistentStore } from '@/lib/persistent-store';
import type { GoalId } from '@/types/goal';
import { goals, readiness } from '@/utils/mock';

const goalStore = createPersistentStore<GoalId>({
  key: 'quest:goal',
  fallback: readiness.learner.goalId,
  isValid: (value): value is GoalId => goals.some(({ id }) => id === value),
});

/** The learner's goal after school, remembered on this device. */
export function useGoal() {
  const goalId = useSyncExternalStore(goalStore.subscribe, goalStore.get);
  const goal = goals.find(({ id }) => id === goalId) ?? goals[0];
  return { goal, setGoal: goalStore.set };
}
