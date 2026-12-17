import { iconsRecord, type IconType } from '@/constants/icons-record';
import type { SkillId } from '@/types/readiness';

interface SkillMeta {
  icon: IconType;
  iconClass: string;
  tintClass: string;
  barClass: string;
}

// Class names are written out in full so Tailwind can find them.
export const skillMeta: Record<SkillId, SkillMeta> = {
  academics: {
    icon: iconsRecord.academics,
    iconClass: 'text-navy',
    tintClass: 'bg-navy/10',
    barClass: 'bg-navy',
  },
  career_skills: {
    icon: iconsRecord.career_skills,
    iconClass: 'text-magenta-pink',
    tintClass: 'bg-magenta-pink/10',
    barClass: 'bg-magenta-pink',
  },
  life_skills: {
    icon: iconsRecord.life_skills,
    iconClass: 'text-success-green',
    tintClass: 'bg-success-green/10',
    barClass: 'bg-success-green',
  },
  entrepreneurship: {
    icon: iconsRecord.entrepreneurship,
    iconClass: 'text-warning-orange',
    tintClass: 'bg-warning-orange/10',
    barClass: 'bg-warning-orange',
  },
};
