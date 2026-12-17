import type { BadgeVariant } from '@/components/ui/badge';
import type { SkillStatus } from '@/types/readiness';

export const skillStatus: Record<SkillStatus, { label: string; variant: BadgeVariant }> = {
  strong: { label: 'Strong', variant: 'success' },
  on_track: { label: 'On track', variant: 'success' },
  building: { label: 'Building', variant: 'default' },
  needs_focus: { label: 'Needs focus', variant: 'warning' },
};
