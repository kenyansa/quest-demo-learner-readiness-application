import { describe, expect, it } from 'vitest';
import type { Activity } from '@/types/activity';
import { isOverdue, planActivities } from './activities';

function activity(id: string, overrides: Partial<Activity> = {}): Activity {
  return {
    id,
    title: id,
    skill: 'academics',
    durationMinutes: 10,
    dueDate: null,
    description: '',
    steps: [],
    ...overrides,
  };
}

const ids = (list: Activity[]) => list.map(({ id }) => id);

describe('planActivities', () => {
  const all = [
    activity('other'),
    activity('later', { dueDate: '2027-03-01', skill: 'life_skills' }),
    activity('sooner', { dueDate: '2027-02-01' }),
    activity('focus', { skill: 'life_skills' }),
    activity('finished', { skill: 'life_skills' }),
  ];

  it('puts each activity in one group, with the nearest deadline first', () => {
    const plan = planActivities(all, { focusSkillId: 'life_skills', doneIds: ['finished'] });

    expect(ids(plan.deadlines)).toEqual(['sooner', 'later']);
    expect(ids(plan.forFocus)).toEqual(['focus']);
    expect(ids(plan.more)).toEqual(['other']);
    expect(ids(plan.done)).toEqual(['finished']);
  });

  it('moves a finished deadline to done', () => {
    const plan = planActivities(all, { doneIds: ['sooner'] });
    expect(ids(plan.deadlines)).toEqual(['later']);
    expect(ids(plan.done)).toEqual(['sooner']);
  });
});

describe('isOverdue', () => {
  const deadline = activity('deadline', { dueDate: '2027-02-26' });

  it('starts the day after the due date', () => {
    expect(isOverdue(deadline, new Date(2027, 1, 26, 23, 59))).toBe(false);
    expect(isOverdue(deadline, new Date(2027, 1, 27, 0, 1))).toBe(true);
  });

  it('never applies without a due date', () => {
    expect(isOverdue(activity('open'), new Date(2027, 1, 27))).toBe(false);
  });
});
