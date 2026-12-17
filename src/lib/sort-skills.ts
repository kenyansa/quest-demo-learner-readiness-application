import type { ReadinessSkill } from '@/types/readiness';

export type SkillOrder = 'strongest' | 'focus';

export function sortSkills(skills: ReadinessSkill[], order: SkillOrder): ReadinessSkill[] {
  const direction = order === 'strongest' ? -1 : 1;
  return [...skills].sort((a, b) => direction * (a.score - b.score));
}
