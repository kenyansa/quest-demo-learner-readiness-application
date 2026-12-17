import { describe, expect, it } from 'vitest';
import type { Goal } from '@/types/goal';
import type { ReadinessSkill, SkillId } from '@/types/readiness';
import { compareToGoal, findFocus, sortFits } from './goal-fit';

const goal: Goal = {
  id: 'work',
  label: 'Find a job',
  shortLabel: 'work',
  targets: { academics: 60, career_skills: 80, life_skills: 70, entrepreneurship: 50 },
};

function skill(id: SkillId, score: number): ReadinessSkill {
  return { id, label: id, score, description: '', areas: [] };
}

describe('compareToGoal', () => {
  it('counts a score equal to the target as on target, and never goes negative', () => {
    const [equal, above, below] = compareToGoal(
      [skill('academics', 60), skill('life_skills', 90), skill('career_skills', 65)],
      goal
    );

    expect(equal).toMatchObject({ gap: 0, isOnTarget: true });
    expect(above).toMatchObject({ gap: 0, isOnTarget: true });
    expect(below).toMatchObject({ gap: 15, isOnTarget: false });
  });
});

describe('findFocus', () => {
  it('picks the widest gap, even when another score is lower', () => {
    const fits = compareToGoal([skill('entrepreneurship', 45), skill('career_skills', 60)], goal);
    expect(findFocus(fits)?.skill.id).toBe('career_skills');
  });

  it('breaks a tie with the lowest score', () => {
    const fits = compareToGoal([skill('career_skills', 70), skill('life_skills', 60)], goal);
    expect(findFocus(fits)?.skill.id).toBe('life_skills');
  });

  it('is undefined when there are no skills', () => {
    expect(findFocus([])).toBeUndefined();
  });
});

it('sorts strongest first without changing the original list', () => {
  const fits = compareToGoal([skill('life_skills', 50), skill('academics', 80)], goal);
  expect(sortFits(fits, 'strongest').map(({ skill }) => skill.score)).toEqual([80, 50]);
  expect(fits.map(({ skill }) => skill.score)).toEqual([50, 80]);
});
