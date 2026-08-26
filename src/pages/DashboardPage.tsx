import { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { getGreeting } from '../utils/formatters';
import BalanceCard from '../components/dashboard/BalanceCard';
import SpendingChart from '../components/dashboard/SpendingChart';
import CategoryDonut from '../components/dashboard/CategoryDonut';
import GoalsPreview from '../components/dashboard/GoalsPreview';
import ForecastCard from '../components/analytics/ForecastCard';
import TransactionItem from '../components/transactions/TransactionItem';
import TransactionForm from '../components/transactions/TransactionForm';
import Modal from '../components/ui/Modal';
import Card from '../components/ui/Card';

export default function DashboardPage() {
  const {
    transactions, categories, goals, currency,
    getTotalIncome, getTotalExpenses, getBalance,
    addTransaction, deleteTransaction,
  } = useBudget();

  const [showModal, setShowModal] = useState(false);
  const [txType, setTxType] = useState<'income' | 'expense'>('expense');

  const monthIncome = getTotalIncome('month');
  const monthExpenses = getTotalExpenses('month');
  const balance = getBalance();

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const openModal = (type: 'income' | 'expense') => {
    setTxType(type);
    setShowModal(true);
  };

  return (
    <div className="page-container">
      <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-6">
        {getGreeting()}
      </h2>

      <div className="space-y-6">
        <BalanceCard
          balance={balance}
          income={monthIncome}
          expenses={monthExpenses}
          currency={currency}
          onAddIncome={() => openModal('income')}
          onAddExpense={() => openModal('expense')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SpendingChart transactions={transactions} />
          <CategoryDonut transactions={transactions} categories={categories} />
        </div>

        <ForecastCard />

        <GoalsPreview goals={goals} />

        {recentTransactions.length > 0 && (
          <Card>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-3">
              Последние операции
            </h3>
            <div className="-mx-5">
              {recentTransactions.map((tx) => (
                <TransactionItem
                  key={tx.id}
                  transaction={tx}
                  onDelete={deleteTransaction}
                />
              ))}
            </div>
          </Card>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={txType === 'income' ? 'Новый доход' : 'Новый расход'}
      >
        <TransactionForm
          type={txType}
          onSubmit={(tx) => addTransaction(tx)}
          onClose={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}
