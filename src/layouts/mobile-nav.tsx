import { NavLink } from 'react-router-dom';
import { navItems } from '@/constants/nav-items';
import { cn } from '@/utils/utils';

export default function MobileNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100"
    >
      <ul className="flex">
        {navItems.map(({ label, to, icon: Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center px-3 py-2 text-xs transition',
                  isActive ? 'font-medium text-blue-900' : 'text-slate-600 hover:text-blue-900'
                )
              }
            >
              <Icon className="h-5 w-5 mb-1" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
