import { useEffect, useRef } from 'react';
import { iconsRecord } from '@/constants/icons-record';
import type { Activity } from '@/types/activity';

interface CompletionNoticeProps {
  activity: Activity;
  onUndo: (activity: Activity) => void;
  onDismiss: () => void;
}

const actionClass = 'min-h-11 rounded-md px-3 text-sm font-semibold hover:bg-white/10';

export default function CompletionNotice({ activity, onUndo, onDismiss }: CompletionNoticeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Done = iconsRecord.done;

  // The finished card leaves the list, so move focus here instead of losing it.
  useEffect(() => ref.current?.focus(), [activity.id]);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-label={`Nice work. ${activity.title} is done.`}
      className="fixed inset-x-4 bottom-20 z-40 mx-auto flex max-w-md items-center gap-2 rounded-xl bg-dark-blue py-2 pl-4 pr-2 text-white shadow-lg md:bottom-6"
    >
      <Done className="h-5 w-5 shrink-0 text-success-green" aria-hidden />
      <p className="min-w-0 flex-1 text-sm">
        <span className="font-semibold">Nice work!</span> {activity.title} is done.
      </p>
      <button type="button" className={actionClass} onClick={() => onUndo(activity)}>
        Undo
      </button>
      <button type="button" className={actionClass} onClick={onDismiss}>
        Close
      </button>
    </div>
  );
}
