import { Link } from 'react-router-dom';
import logo from '@/assets/logo.svg';
import { gradeLabel } from '@/lib/grade';
import type { Learner } from '@/types/readiness';

interface TopbarProps {
  learner: Learner;
}

export default function Topbar({ learner }: TopbarProps) {
  const grade = gradeLabel(learner.grade);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="flex w-full items-center justify-between px-4 md:px-6 py-2">
        <Link to="/" className="flex min-h-11 items-center gap-2">
          <img src={logo} alt="" className="h-8 w-8" />
          <span className="text-lg font-semibold text-slate-900">Quest</span>
        </Link>

        <Link
          to="/profile"
          className="flex min-h-11 items-center gap-3 rounded-lg px-2 hover:bg-slate-50"
        >
          <span className="text-right leading-tight">
            <span className="block text-sm font-medium text-slate-900">{learner.name}</span>
            <span className="block text-xs text-slate-500">{grade}</span>
          </span>
          <span className="sr-only">View your profile</span>
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-medium text-slate-700"
          >
            {learner.name.charAt(0).toUpperCase()}
          </span>
        </Link>
      </div>
    </header>
  );
}
