import { useState, useSyncExternalStore } from 'react';
import { createPersistentStore } from '@/lib/persistent-store';
import type { Activity } from '@/types/activity';

const doneStore = createPersistentStore<string[]>({
  key: 'quest:done-activities',
  fallback: [],
  isValid: (value): value is string[] =>
    Array.isArray(value) && value.every((id) => typeof id === 'string'),
});

/** Activities finished on this device, plus the latest one so the page can offer an undo. */
export function useCompletedActivities() {
  const doneIds = useSyncExternalStore(doneStore.subscribe, doneStore.get);
  const [justDone, setJustDone] = useState<Activity | null>(null);

  function complete(activity: Activity) {
    doneStore.set([...new Set([...doneStore.get(), activity.id])]);
    setJustDone(activity);
  }

  function undo(activity: Activity) {
    doneStore.set(doneStore.get().filter((id) => id !== activity.id));
    setJustDone(null);
  }

  return { doneIds, justDone, complete, undo, dismiss: () => setJustDone(null) };
}
