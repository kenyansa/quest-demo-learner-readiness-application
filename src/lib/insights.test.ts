import { describe, expect, it } from 'vitest';
import type { ReadinessSkill, SkillId } from '@/types/readiness';
import { computeInsights } from './insights';

function skill(id: SkillId, score: number): ReadinessSkill {
  return { id, label: id, score, status: 'building', description: '' };
}

describe('computeInsights', () => {
  it('returns null when there are no skills', () => {
    expect(computeInsights([])).toBeNull();
  });

  it('picks the highest and lowest scores and names both', () => {
    const result = computeInsights([
      skill('career_skills', 60),
      skill('academics', 80),
      skill('entrepreneurship', 50),
    ]);

    expect(result?.strongestSkill.id).toBe('academics');
    expect(result?.focusSkill.id).toBe('entrepreneurship');
    expect(result?.message).toContain('strongest in academics');
    expect(result?.message).toContain('Working on entrepreneurship');
  });

  it.each([
    { low: 66, balanced: true },
    { low: 65, balanced: false },
  ])('treats 80 and $low as balanced: $balanced', ({ low, balanced }) => {
    const result = computeInsights([skill('academics', 80), skill('life_skills', low)]);
    expect(result?.message.includes('growing evenly')).toBe(balanced);
  });
});
