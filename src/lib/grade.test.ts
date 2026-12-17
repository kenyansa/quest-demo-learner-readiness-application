import { expect, it } from 'vitest';
import { gradeLabel, schoolStage } from './grade';

it('labels a grade', () => {
  expect(gradeLabel(11)).toBe('Grade 11');
});

it('moves from junior to senior school at Grade 10', () => {
  expect(schoolStage(9)).toBe('Junior school');
  expect(schoolStage(10)).toBe('Senior school');
});
