import type { ComponentType, SVGProps } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  CircleCheck,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  IdCard,
  Landmark,
  LayoutDashboard,
  Rocket,
  Store,
  User,
  Wrench,
} from 'lucide-react';

export type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export const iconsRecord = {
  dashboard: LayoutDashboard,
  activities: ClipboardList,
  user: User,

  academics: GraduationCap,
  career_skills: Briefcase,
  life_skills: HeartHandshake,
  entrepreneurship: Rocket,

  university: Landmark,
  tvet: Wrench,
  work: IdCard,
  business: Store,

  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  check: Check,
  chevronDown: ChevronDown,
  done: CircleCheck,
} satisfies Record<string, IconType>;
