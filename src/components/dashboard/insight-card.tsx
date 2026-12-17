import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { iconsRecord } from '@/constants/icons-record';
import type { ReadinessSkill } from '@/types/readiness';

interface InsightCardProps {
  focusSkill: ReadinessSkill;
  message: string;
}

export default function InsightCard({ focusSkill, message }: InsightCardProps) {
  const Sparkles = iconsRecord.ai;

  return (
    <section className="flex flex-col rounded-xl bg-blue-900 p-4 text-white">
      <div className="flex items-center gap-2">
        <div className="rounded-md bg-white/15 p-1.5">
          <Sparkles className="h-4 w-4" />
        </div>
        <p className="text-xs font-semibold">Coach insight</p>
      </div>

      <h2 className="mt-2 text-sm font-semibold leading-snug">Focus on {focusSkill.label} next.</h2>
      <p className="mb-3 mt-1 text-xs leading-snug text-white/90">{message}</p>

      <Button asChild variant="secondary" size="lg" className="mt-auto w-full">
        <Link to={`/skills/${focusSkill.id}`}>Go to {focusSkill.label}</Link>
      </Button>
    </section>
  );
}
