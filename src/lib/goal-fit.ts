import type { Goal } from '@/types/goal';
import type { ReadinessSkill } from '@/types/readiness';

export interface SkillFit {
  skill: ReadinessSkill;
  target: number;
  /** Points still needed. Zero once the target is reached. */
  gap: number;
  isOnTarget: boolean;
}

export type SkillOrder = 'strongest' | 'focus';

export function compareToGoal(skills: ReadinessSkill[], goal: Goal): SkillFit[] {
  return skills.map((skill) => {
    const target = goal.targets[skill.id];
    const gap = Math.max(0, target - skill.score);
    return { skill, target, gap, isOnTarget: gap === 0 };
  });
}

export function sortFits(fits: SkillFit[], order: SkillOrder): SkillFit[] {
  return [...fits].sort((a, b) =>
    order === 'strongest'
      ? b.skill.score - a.skill.score
      : b.gap - a.gap || a.skill.score - b.skill.score
  );
}

/** The widest gap wins, then the lowest score. Undefined only when there are no skills. */
export function findFocus(fits: SkillFit[]): SkillFit | undefined {
  return sortFits(fits, 'focus')[0];
}
