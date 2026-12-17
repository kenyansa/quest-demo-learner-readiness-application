import InsightCard from '@/components/dashboard/insight-card';
import ReadinessCard from '@/components/dashboard/readiness-card';
import SkillBreakdown from '@/components/dashboard/skill-breakdown';
import UpNextCard from '@/components/dashboard/up-next-card';
import { computeInsights } from '@/lib/insights';
import { activities, readiness } from '@/utils/mock';

export default function Dashboard() {
  const insights = computeInsights(readiness.skills);

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-5 md:px-6 xl:px-8">
      <header className="space-y-0.5">
        <h1 className="text-lg font-semibold text-blue-900 md:text-xl">
          Ready to take on the world?
        </h1>
        <p className="text-[13px] text-slate-600">See how ready you are for what comes next.</p>
      </header>

      {/* Source order is the phone order: how ready, what next, which skills, which activities. */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="grid min-w-0 lg:col-span-8">
          <ReadinessCard learner={readiness.learner} overall={readiness.overallReadiness} />
        </div>
        {insights && (
          <div className="grid min-w-0 lg:col-span-4">
            <InsightCard focusSkill={insights.focusSkill} message={insights.message} />
          </div>
        )}
        <div className="min-w-0 lg:col-span-8 lg:col-start-1">
          <SkillBreakdown skills={readiness.skills} />
        </div>
        <div className="min-w-0 lg:col-span-4">
          <UpNextCard activities={activities} />
        </div>
      </div>
    </div>
  );
}
