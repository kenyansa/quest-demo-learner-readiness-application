import { expect, it } from 'vitest';
import { activities, goals, readiness } from './mock';

const average = (scores: number[]) =>
  Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);

it('has an overall score that matches the skills', () => {
  expect(readiness.overallReadiness.score).toBe(average(readiness.skills.map((s) => s.score)));
});

it.each(readiness.skills)('has $label areas that average to its score', ({ score, areas }) => {
  expect(average(areas.map((area) => area.score))).toBe(score);
});

it.each(goals)('has a target for every skill in "$label"', ({ targets }) => {
  expect(Object.keys(targets).sort()).toEqual(readiness.skills.map(({ id }) => id).sort());
});

it('has a known default goal and unique activity ids', () => {
  expect(goals.map(({ id }) => id)).toContain(readiness.learner.goalId);
  expect(new Set(activities.map(({ id }) => id)).size).toBe(activities.length);
});
