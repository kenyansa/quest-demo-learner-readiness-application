import { Outlet, useLocation } from 'react-router-dom';
import { readiness } from '@/utils/mock';
import MobileNav from './mobile-nav';
import Sidebar from './sidebar';
import Topbar from './topbar';

export default function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="h-dvh bg-slate-50 text-slate-900 flex flex-col">
      <Topbar learner={readiness.learner} />
      <div className="flex flex-1 min-h-0">
        <div className="hidden md:flex w-64 shrink-0 border-r border-slate-200 bg-white">
          <Sidebar />
        </div>

        {/* The key resets the scroll position when the page changes. */}
        <main key={pathname} className="flex-1 min-w-0 overflow-y-auto">
          {/* The extra bottom padding clears the fixed mobile nav. */}
          <div className="w-full p-4 pb-24 md:p-6 xl:p-8">
            <Outlet />
          </div>
        </main>
      </div>

      <div className="md:hidden">
        <MobileNav />
      </div>
    </div>
  );
}
