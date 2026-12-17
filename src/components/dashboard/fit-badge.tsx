import { Badge } from '@/components/ui/badge';
import { iconsRecord } from '@/constants/icons-record';

/** Says in words how far a score is from the goal. */
export default function FitBadge({ gap }: { gap: number }) {
  const Check = iconsRecord.check;

  if (gap === 0) {
    return (
      <Badge variant="success" className="gap-1">
        <Check className="h-3 w-3" aria-hidden />
        On target
      </Badge>
    );
  }

  return <Badge variant="warning">{gap} {gap === 1 ? 'point' : 'points'} to go</Badge>;
}
