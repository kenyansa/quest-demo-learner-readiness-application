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

      {skills.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">Your skill scores will show up here soon.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {skills.map((skill) => (
            <li key={skill.id}>
              <SkillRow skill={skill} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
