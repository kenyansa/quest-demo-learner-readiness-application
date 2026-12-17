import { describe, expect, it } from 'vitest';
import type { Activity } from '@/types/activity';
import { formatDueDate, isOverdue, sortActivitiesByPriorityThenDueDate } from './utils';

function activity(overrides: Partial<Activity>): Activity {
  return {
    id: 'id',
    title: 'Title',
    skill: 'academics',
    durationMinutes: null,
    status: 'optional',
    dueDate: null,
    description: '',
    ...overrides,
  };
}

describe('sortActivitiesByPriorityThenDueDate', () => {
  it('puts deadlines first by date, then recommended, then optional by title', () => {
    const sorted = [
      activity({ id: 'optional-b', title: 'B' }),
      activity({ id: 'optional-a', title: 'A' }),
      activity({ id: 'recommended', status: 'recommended' }),
      activity({ id: 'undated', status: 'deadline' }),
      activity({ id: 'later', status: 'deadline', dueDate: '2027-03-01' }),
      activity({ id: 'sooner', status: 'deadline', dueDate: '2027-02-01' }),
    ].sort(sortActivitiesByPriorityThenDueDate);

    expect(sorted.map(({ id }) => id)).toEqual([
      'sooner',
      'later',
      'undated',
      'recommended',
      'optional-a',
      'optional-b',
    ]);
  });
});

describe('isOverdue', () => {
  const deadline = activity({ status: 'deadline', dueDate: '2027-02-26' });

  it('is not overdue at any time on the due date', () => {
    expect(isOverdue(deadline, new Date(2027, 1, 26, 0, 1))).toBe(false);
    expect(isOverdue(deadline, new Date(2027, 1, 26, 23, 59))).toBe(false);
  });

  it('is overdue from the next day', () => {
    expect(isOverdue(deadline, new Date(2027, 1, 27, 0, 1))).toBe(true);
  });

  it('only applies to deadlines with a date', () => {
    const now = new Date(2027, 1, 27);
    expect(isOverdue(activity({ status: 'deadline' }), now)).toBe(false);
    expect(isOverdue(activity({ dueDate: '2027-02-26' }), now)).toBe(false);
  });
});

it('formats a date without shifting the day', () => {
  expect(formatDueDate('2027-02-26')).toBe('26 Feb');
});
