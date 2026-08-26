import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Tag,
  Target,
  Repeat,
  BarChart3,
  Bot,
  Settings,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { to: '/', label: 'Главная', icon: LayoutDashboard },
  { to: '/transactions', label: 'Транзакции', icon: ArrowLeftRight },
  { to: '/categories', label: 'Категории', icon: Tag },
  { to: '/goals', label: 'Цели', icon: Target },
  { to: '/recurring', label: 'Подписки', icon: Repeat },
  { to: '/analytics', label: 'Аналитика', icon: BarChart3 },
  { to: '/assistant', label: 'AI Ассистент', icon: Bot },
];

export default function Sidebar() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-dark-800/90 backdrop-blur-xl border-r border-dark-600 flex-col z-40">
      <div className="px-6 py-6 border-b border-dark-600">
        <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          💰 BudgetFlow
        </h1>
        <p className="text-xs text-gray-500 mt-1">Контроль бюджета</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'text-[var(--text-primary)] bg-emerald-500/10 border-l-2 border-emerald-500'
                  : 'text-gray-400 hover:text-[var(--text-primary)] hover:bg-dark-700'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-4 space-y-1">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-[var(--text-primary)] hover:bg-dark-700 transition-all duration-200 w-full"
        >
          {resolvedTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          <span>{resolvedTheme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</span>
        </button>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'text-[var(--text-primary)] bg-emerald-500/10'
                : 'text-gray-400 hover:text-[var(--text-primary)] hover:bg-dark-700'
            }`
          }
        >
          <Settings size={20} />
          <span>Настройки</span>
        </NavLink>
      </div>
    </aside>
  );
}
