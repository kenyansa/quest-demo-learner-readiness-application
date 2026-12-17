import { expect, it } from 'vitest';
import type { ReadinessSkill } from '@/types/readiness';
import { sortSkills } from './sort-skills';

const skills: ReadinessSkill[] = [
  { id: 'career_skills', label: 'Career', score: 60, status: 'building', description: '' },
  { id: 'academics', label: 'Academics', score: 80, status: 'strong', description: '' },
  { id: 'life_skills', label: 'Life', score: 50, status: 'needs_focus', description: '' },
];
const scores = (list: ReadinessSkill[]) => list.map(({ score }) => score);

it('sorts in both directions without changing the original list', () => {
  expect(scores(sortSkills(skills, 'strongest'))).toEqual([80, 60, 50]);
  expect(scores(sortSkills(skills, 'focus'))).toEqual([50, 60, 80]);
  expect(scores(skills)).toEqual([60, 80, 50]);
});
