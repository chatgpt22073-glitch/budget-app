import { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { TimePeriod } from '../types';
import { formatCurrency, formatDateShort } from '../utils/formatters';
import { filterByPeriod } from '../utils/calculations';
import StatsCards from '../components/analytics/StatsCards';
import MonthlyChart from '../components/analytics/MonthlyChart';
import IncomeExpenseChart from '../components/analytics/IncomeExpenseChart';
import HeatMap from '../components/analytics/HeatMap';
import Card from '../components/ui/Card';

const periodLabels: { value: TimePeriod; label: string }[] = [
  { value: 'week', label: 'Неделя' },
  { value: 'month', label: 'Месяц' },
  { value: 'year', label: 'Год' },
  { value: 'all', label: 'Всё время' },
];

export default function AnalyticsPage() {
  const { transactions, getCategoryById } = useBudget();
  const [period, setPeriod] = useState<TimePeriod>('month');

  const filtered = filterByPeriod(transactions, period);
  const topExpenses = [...filtered]
    .filter((tx) => tx.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return (
    <div className="page-container">
      <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-6">Аналитика</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {periodLabels.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setPeriod(value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              period === value
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'text-gray-400 hover:text-white bg-dark-700 border border-dark-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <StatsCards period={period} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MonthlyChart transactions={filtered} />
          <IncomeExpenseChart transactions={transactions} />
        </div>

        <HeatMap transactions={transactions} />

        {topExpenses.length > 0 && (
          <Card>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-3">Топ расходы</h3>
            <div className="space-y-2">
              {topExpenses.map((tx, i) => {
                const cat = getCategoryById(tx.categoryId);
                return (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-dark-700/50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-600 w-5">{i + 1}</span>
                      <div>
                        <p className="text-sm text-white">{tx.description}</p>
                        <p className="text-xs text-gray-500">
                          {cat?.name} · {formatDateShort(tx.date)}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-rose-400">
                      −{formatCurrency(tx.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
