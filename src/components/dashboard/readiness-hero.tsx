import type { SkillFit } from '@/lib/goal-fit';
import type { Goal, GoalId } from '@/types/goal';
import type { Learner, OverallReadiness } from '@/types/readiness';
import GoalPicker from './goal-picker';
import ReadinessCompass from './readiness-compass';

interface ReadinessHeroProps {
  learner: Learner;
  overall: OverallReadiness;
  fits: SkillFit[];
  goal: Goal;
  goals: Goal[];
  onGoalChange: (id: GoalId) => void;
}

export default function ReadinessHero({
  learner,
  overall,
  fits,
  goal,
  goals,
  onGoalChange,
}: ReadinessHeroProps) {
  const firstName = learner.name.split(' ')[0];
  const onTargetCount = fits.filter(({ isOnTarget }) => isOnTarget).length;

  return (
    <section className="grid gap-8 rounded-2xl bg-navy p-5 text-white sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div>
        <p className="text-sm text-white/85">Hi {firstName}</p>
        <h1 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">
          You’re {overall.score}% ready for life after school
        </h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-white/85">
          {overall.interpretation} {overall.description}
        </p>

        <div className="mt-6">
          <GoalPicker goals={goals} selectedId={goal.id} onSelect={onGoalChange} />
        </div>
      </div>

      <div>
        {fits.length > 0 && (
          <>
            <p role="status" className="mb-4 text-center text-sm font-medium">
              You’re on target in {onTargetCount} of {fits.length} skills for {goal.shortLabel}.
            </p>
            <ReadinessCompass fits={fits} />
          </>
        )}
      </div>
    </section>
  );
}
