import { iconsRecord, type IconType } from '@/constants/icons-record';
import type { SkillId } from '@/types/readiness';

interface SkillMeta {
  icon: IconType;
  iconClass: string;
  tintClass: string;
}

// Class names are written out in full so Tailwind can find them.
export const skillMeta: Record<SkillId, SkillMeta> = {
  academics: {
    icon: iconsRecord.academics,
    iconClass: 'text-navy',
    tintClass: 'bg-navy/10',
  },
  career_skills: {
    icon: iconsRecord.career_skills,
    iconClass: 'text-magenta-pink',
    tintClass: 'bg-magenta-pink/10',
  },
  life_skills: {
    icon: iconsRecord.life_skills,
    iconClass: 'text-emerald-600',
    tintClass: 'bg-success-green/10',
  },
  entrepreneurship: {
    icon: iconsRecord.entrepreneurship,
    iconClass: 'text-amber-600',
    tintClass: 'bg-warning-orange/10',
  },
};
