import type { ReadinessInsights, ReadinessSkill } from '@/types/readiness';

/** Below this gap between the top and bottom scores, no single skill stands out. */
const MIN_STANDOUT_GAP = 15;

/** Returns null when there are no skills to compare. */
export function computeInsights(skills: ReadinessSkill[]): ReadinessInsights | null {
  if (skills.length === 0) return null;

  const sorted = [...skills].sort((a, b) => b.score - a.score);
  const strongestSkill = sorted[0];
  const focusSkill = sorted[sorted.length - 1];
  const isBalanced = strongestSkill.score - focusSkill.score < MIN_STANDOUT_GAP;

  return {
    strongestSkill,
    focusSkill,
    message: isBalanced
      ? 'Your skills are growing evenly. A little more practice here will lift your overall readiness.'
      : `You are strongest in ${strongestSkill.label}. Working on ${focusSkill.label} next will lift your overall readiness.`,
  };
}
