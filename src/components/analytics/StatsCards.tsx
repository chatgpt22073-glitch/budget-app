import { TrendingUp, TrendingDown, Wallet, Calendar } from 'lucide-react';
import { TimePeriod } from '../../types';
import { useBudget } from '../../context/BudgetContext';
import { formatCurrency, getPeriodDays } from '../../utils/formatters';

interface StatsCardsProps {
  period: TimePeriod;
}

export default function StatsCards({ period }: StatsCardsProps) {
  const { getTotalIncome, getTotalExpenses } = useBudget();

  const income = getTotalIncome(period);
  const expenses = getTotalExpenses(period);
  const balance = income - expenses;
  const days = getPeriodDays(period);
  const avgDaily = days === Infinity ? 0 : Math.round(expenses / Math.max(days, 1));

  const cards = [
    {
      label: 'Доходы',
      value: formatCurrency(income),
      icon: TrendingUp,
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400',
      valueColor: 'text-emerald-400',
    },
    {
      label: 'Расходы',
      value: formatCurrency(expenses),
      icon: TrendingDown,
      iconBg: 'bg-rose-500/10',
      iconColor: 'text-rose-400',
      valueColor: 'text-rose-400',
    },
    {
      label: 'Баланс',
      value: formatCurrency(balance),
      icon: Wallet,
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-400',
      valueColor: balance >= 0 ? 'text-emerald-400' : 'text-rose-400',
    },
    {
      label: 'Ср. расход/день',
      value: formatCurrency(avgDaily),
      icon: Calendar,
      iconBg: 'bg-amber-500/10',
      iconColor: 'text-amber-400',
      valueColor: 'text-[var(--text-primary)]',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((card) => (
        <div key={card.label} className="glass-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg ${card.iconBg} flex items-center justify-center`}>
              <card.icon size={16} className={card.iconColor} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mb-0.5">{card.label}</p>
          <p className={`text-lg font-bold ${card.valueColor}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}
