import type { GradeLevel } from '@/types/readiness';

export function gradeLabel(grade: GradeLevel) {
  return `Grade ${grade}`;
}

/** Kenya's CBE structure: Grades 7–9 are junior school, Grades 10–12 are senior school. */
export function schoolStage(grade: GradeLevel) {
  return grade <= 9 ? 'Junior school' : 'Senior school';
}
