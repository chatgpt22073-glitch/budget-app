import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Target, BarChart3, Bot } from 'lucide-react';

const tabs = [
  { to: '/', label: 'Главная', icon: LayoutDashboard },
  { to: '/transactions', label: 'Операции', icon: ArrowLeftRight },
  { to: '/goals', label: 'Цели', icon: Target },
  { to: '/analytics', label: 'Аналитика', icon: BarChart3 },
  { to: '/assistant', label: 'AI', icon: Bot },
];

export default function BottomNav() {
  return (
    <nav className="flex lg:hidden fixed bottom-0 left-0 right-0 bg-dark-800/95 backdrop-blur-xl border-t border-dark-600 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center justify-around w-full px-2 py-1">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl text-[10px] font-medium transition-all duration-200 min-w-[52px] ${
                isActive
                  ? 'text-emerald-400'
                  : 'text-gray-500 active:text-gray-300'
              }`
            }
          >
            <Icon size={20} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
