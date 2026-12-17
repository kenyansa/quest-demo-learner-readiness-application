import type { GoalId } from './goal';

export type SkillId = 'academics' | 'career_skills' | 'life_skills' | 'entrepreneurship';

export interface SkillArea {
  label: string;
  score: number;
}

export interface ReadinessSkill {
  id: SkillId;
  label: string;
  score: number;
  description: string;
  areas: SkillArea[];
}

export type OverallStatus = 'on_track' | 'at_risk';

export type GradeLevel = 7 | 8 | 9 | 10 | 11 | 12;

export interface Learner {
  id: string;
  name: string;
  grade: GradeLevel;
  gradeEndsOn: string;
  /** The goal shown until the learner picks their own. */
  goalId: GoalId;
}

export interface OverallReadiness {
  score: number;
  status: OverallStatus;
  interpretation: string;
  description: string;
}

export interface ReadinessData {
  learner: Learner;
  overallReadiness: OverallReadiness;
  skills: ReadinessSkill[];
}
