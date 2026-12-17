import type { SkillId } from './readiness';

export type GoalId = 'university' | 'tvet' | 'work' | 'business';

export interface Goal {
  id: GoalId;
  /** Written as an action, for choosing: "Go to university". */
  label: string;
  /** Fits inside a sentence: "your university goal". */
  shortLabel: string;
  targets: Record<SkillId, number>;
}
