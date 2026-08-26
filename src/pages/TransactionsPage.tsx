import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { TimePeriod } from '../types';
import { formatCurrency } from '../utils/formatters';
import TransactionList from '../components/transactions/TransactionList';
import TransactionForm from '../components/transactions/TransactionForm';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

const periodLabels: { value: TimePeriod; label: string }[] = [
  { value: 'week', label: 'Неделя' },
  { value: 'month', label: 'Месяц' },
  { value: 'year', label: 'Год' },
  { value: 'all', label: 'Всё' },
];

const typeFilters = [
  { value: 'all' as const, label: 'Все' },
  { value: 'income' as const, label: 'Доходы' },
  { value: 'expense' as const, label: 'Расходы' },
];

export default function TransactionsPage() {
  const { addTransaction, deleteTransaction, getTransactionsByPeriod } = useBudget();

  const [period, setPeriod] = useState<TimePeriod>('month');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = useMemo(() => {
    let txs = getTransactionsByPeriod(period);
    if (typeFilter !== 'all') {
      txs = txs.filter((tx) => tx.type === typeFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      txs = txs.filter((tx) => tx.description.toLowerCase().includes(q));
    }
    return txs;
  }, [period, typeFilter, search, getTransactionsByPeriod]);

  const totalIncome = filtered
    .filter((tx) => tx.type === 'income')
    .reduce((s, tx) => s + tx.amount, 0);
  const totalExpense = filtered
    .filter((tx) => tx.type === 'expense')
    .reduce((s, tx) => s + tx.amount, 0);

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Транзакции</h1>
        <Button
          icon={<Plus size={18} />}
          onClick={() => setShowModal(true)}
          className="hidden md:flex"
        >
          Добавить
        </Button>
      </div>

      {/* Filters */}
      <div className="space-y-3 mb-6">
        <div className="flex flex-wrap gap-2">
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

        <div className="flex flex-wrap gap-2">
          {typeFilters.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setTypeFilter(value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                typeFilter === value
                  ? 'bg-dark-700 text-[var(--text-primary)] border border-dark-600'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
          <div className="flex-1 min-w-[180px]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass-card p-3 text-center">
          <p className="text-xs text-gray-500">Доходы</p>
          <p className="text-sm font-semibold text-emerald-400">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="glass-card p-3 text-center">
          <p className="text-xs text-gray-500">Расходы</p>
          <p className="text-sm font-semibold text-rose-400">{formatCurrency(totalExpense)}</p>
        </div>
        <div className="glass-card p-3 text-center">
          <p className="text-xs text-gray-500">Баланс</p>
          <p className={`text-sm font-semibold ${totalIncome - totalExpense >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {formatCurrency(totalIncome - totalExpense)}
          </p>
        </div>
      </div>

      <TransactionList transactions={filtered} onDelete={deleteTransaction} />

      {/* Mobile FAB */}
      <button
        onClick={() => setShowModal(true)}
        className="md:hidden fixed bottom-24 right-4 w-14 h-14 gradient-income rounded-full shadow-lg shadow-emerald-500/25 flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus size={24} className="text-[var(--text-primary)]" />
      </button>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Новая транзакция"
      >
        <TransactionForm
          onSubmit={(tx) => addTransaction(tx)}
          onClose={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}
