import { useMemo } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { useBudget } from '../../context/BudgetContext';
import { formatCurrency } from '../../utils/formatters';
import Card from '../ui/Card';

export default function ForecastCard() {
  const { transactions } = useBudget();

  const forecast = useMemo(() => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const daysPassed = now.getDate();
    const daysLeft = daysInMonth - daysPassed;

    const monthExpenses = transactions
      .filter((tx) => tx.type === 'expense' && new Date(tx.date) >= monthStart)
      .reduce((s, tx) => s + tx.amount, 0);

    const monthIncome = transactions
      .filter((tx) => tx.type === 'income' && new Date(tx.date) >= monthStart)
      .reduce((s, tx) => s + tx.amount, 0);

    const dailyAvg = daysPassed > 0 ? monthExpenses / daysPassed : 0;
    const projectedExpenses = monthExpenses + dailyAvg * daysLeft;
    const projectedBalance = monthIncome - projectedExpenses;

    return {
      dailyAvg,
      projectedExpenses,
      projectedBalance,
      daysLeft,
      currentExpenses: monthExpenses,
      isNegative: projectedBalance < 0,
    };
  }, [transactions]);

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={18} className="text-violet-400" />
        <h3 className="text-base font-semibold text-[var(--text-primary)]">Прогноз на месяц</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-dark-700 rounded-xl p-3">
          <p className="text-xs text-[var(--text-muted)] mb-1">Ср. расход/день</p>
          <p className="text-lg font-bold text-[var(--text-primary)]">
            {formatCurrency(forecast.dailyAvg)}
          </p>
        </div>

        <div className="bg-dark-700 rounded-xl p-3">
          <p className="text-xs text-[var(--text-muted)] mb-1">Осталось дней</p>
          <p className="text-lg font-bold text-[var(--text-primary)]">{forecast.daysLeft}</p>
        </div>

        <div className="bg-dark-700 rounded-xl p-3">
          <p className="text-xs text-[var(--text-muted)] mb-1">Прогноз расходов</p>
          <p className="text-lg font-bold text-rose-400">
            {formatCurrency(forecast.projectedExpenses)}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${forecast.isNegative ? 'bg-rose-500/10 border border-rose-500/20' : 'bg-emerald-500/10 border border-emerald-500/20'}`}>
          <p className="text-xs text-[var(--text-muted)] mb-1 flex items-center gap-1">
            {forecast.isNegative ? <AlertTriangle size={10} /> : <TrendingDown size={10} />}
            Прогноз баланса
          </p>
          <p className={`text-lg font-bold ${forecast.isNegative ? 'text-rose-400' : 'text-emerald-400'}`}>
            {formatCurrency(forecast.projectedBalance)}
          </p>
        </div>
      </div>

      {forecast.isNegative && (
        <p className="text-xs text-rose-400 mt-3 bg-rose-500/5 rounded-lg px-3 py-2 border border-rose-500/10">
          ⚠️ При текущем темпе расходов баланс уйдёт в минус. Рекомендуем сократить траты на {formatCurrency(Math.abs(forecast.projectedBalance))}
        </p>
      )}
    </Card>
  );
}
