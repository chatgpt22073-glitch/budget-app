import { TrendingUp, TrendingDown, Plus, Minus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import Button from '../ui/Button';

interface BalanceCardProps {
  balance: number;
  income: number;
  expenses: number;
  currency: string;
  onAddIncome: () => void;
  onAddExpense: () => void;
}

export default function BalanceCard({
  balance,
  income,
  expenses,
  currency,
  onAddIncome,
  onAddExpense,
}: BalanceCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1D27] to-[#252836] border border-dark-600 p-6 md:p-8">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="relative z-10">
        <p className="text-gray-400 text-sm mb-1">Общий баланс</p>
        <p className={`text-3xl md:text-4xl font-bold mb-6 ${balance >= 0 ? 'text-[var(--text-primary)]' : 'text-rose-400'}`}>
          {formatCurrency(balance, currency)}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Доходы</p>
              <p className="text-lg font-semibold text-emerald-400">
                +{formatCurrency(income, currency)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
              <TrendingDown size={20} className="text-rose-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Расходы</p>
              <p className="text-lg font-semibold text-rose-400">
                −{formatCurrency(expenses, currency)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            onClick={onAddIncome}
          >
            Доход
          </Button>
          <Button
            variant="secondary"
            size="md"
            icon={<Minus size={18} />}
            onClick={onAddExpense}
            className="border-rose-500/20 text-rose-400 hover:bg-rose-500/10"
          >
            Расход
          </Button>
        </div>
      </div>
    </div>
  );
}
