import type { ReadinessSkill } from '@/types/readiness';
import SkillRow from './skill-row';

interface SkillBreakdownProps {
  skills: ReadinessSkill[];
}

export default function SkillBreakdown({ skills }: SkillBreakdownProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-5">
      <header>
        <h2 className="text-sm font-semibold text-slate-900">Skill area breakdown</h2>
        <p className="text-xs text-slate-500 mt-0.5">Choose a skill to see your next steps</p>
      </header>

      <div className="mt-4 space-y-3">
        {skills.map((skill) => (
          <SkillRow key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  );
}
