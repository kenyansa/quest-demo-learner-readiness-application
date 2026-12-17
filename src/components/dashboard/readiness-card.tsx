import TrendWave from '@/assets/icons/trend-wave';
import { Badge, type BadgeVariant } from '@/components/ui/badge';
import { gradeLabel, schoolStage } from '@/lib/grade';
import type { Learner, OverallReadiness, OverallStatus } from '@/types/readiness';
import { formatMonthYear } from '@/utils/utils';
import ProgressMessage from './progress-message';
import ReadinessRing from './readiness-ring';

const statusBadge: Record<OverallStatus, { label: string; variant: BadgeVariant }> = {
  on_track: { label: 'On track', variant: 'success' },
  at_risk: { label: 'Room to grow', variant: 'warning' },
};

interface ReadinessCardProps {
  learner: Learner;
  overall: OverallReadiness;
}

export default function ReadinessCard({ learner, overall }: ReadinessCardProps) {
  const value = overall.score;
  const badge = statusBadge[overall.status];

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Readiness</h2>
        <Badge variant={badge.variant} className="gap-1.5">
          {overall.status === 'on_track' && <TrendWave className="h-3.5 w-3.5" aria-hidden />}
          {badge.label}
        </Badge>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="flex items-center sm:justify-start">
          <div className="relative">
            <ReadinessRing value={value} size={110} strokeWidth={10} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-2xl font-semibold text-slate-900">{value}%</div>
              <div className="text-[10px] tracking-wide text-slate-500">Readiness</div>
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <ProgressMessage
            interpretation={overall.interpretation}
            description={overall.description}
          />
          <dl className="mt-4 grid grid-cols-2 gap-4 text-xs text-slate-500">
            <div>
              <dt>Your grade</dt>
              <dd className="mt-1 text-slate-900 font-medium">
                {gradeLabel(learner.grade)} ({schoolStage(learner.grade)})
              </dd>
            </div>
            <div>
              <dt>Grade ends</dt>
              <dd className="mt-1 text-slate-900 font-medium">
                {formatMonthYear(learner.gradeEndsOn)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
