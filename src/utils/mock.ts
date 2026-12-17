import activitiesJson from '@/json/activities.json';
import goalsJson from '@/json/goals.json';
import readinessJson from '@/json/readiness.json';
import type { Activity } from '@/types/activity';
import type { Goal } from '@/types/goal';
import type { ReadinessData } from '@/types/readiness';

export const readiness = readinessJson as ReadinessData;
export const activities: Activity[] = (activitiesJson as { activities: Activity[] }).activities;
export const goals: Goal[] = (goalsJson as { goals: Goal[] }).goals;
