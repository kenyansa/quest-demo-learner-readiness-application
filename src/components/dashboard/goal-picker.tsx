import { iconsRecord } from '@/constants/icons-record';
import type { Goal, GoalId } from '@/types/goal';

interface GoalPickerProps {
  goals: Goal[];
  selectedId: GoalId;
  onSelect: (id: GoalId) => void;
}

export default function GoalPicker({ goals, selectedId, onSelect }: GoalPickerProps) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-white">What do you want to do after school?</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {goals.map(({ id, label }) => {
          const Icon = iconsRecord[id];
          return (
            <label
              key={id}
              className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-white/30 px-3 py-2 text-[13px] font-medium leading-tight text-white transition hover:bg-white/10 has-checked:border-white has-checked:bg-white has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-bright-yellow"
            >
              <input
                type="radio"
                name="goal"
                value={id}
                checked={id === selectedId}
                onChange={() => onSelect(id)}
                className="sr-only"
              />
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
