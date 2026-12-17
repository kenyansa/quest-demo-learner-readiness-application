import { NavLink } from 'react-router-dom';
import { navItems } from '@/constants/nav-items';
import { cn } from '@/utils/utils';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white p-4">
      <nav aria-label="Main" className="space-y-1">
        {navItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-slate-100 text-blue-800'
                  : 'text-slate-800 hover:bg-slate-100 hover:text-blue-800'
              )
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
