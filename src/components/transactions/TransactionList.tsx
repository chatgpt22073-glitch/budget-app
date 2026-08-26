import { Transaction } from '../../types';
import { groupByDate } from '../../utils/calculations';
import { getRelativeDate, formatCurrency } from '../../utils/formatters';
import TransactionItem from './TransactionItem';
import { Inbox } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <Inbox size={48} strokeWidth={1} className="mb-3 text-gray-600" />
        <p className="text-base font-medium">Транзакций пока нет</p>
        <p className="text-sm mt-1">Добавьте первую операцию</p>
      </div>
    );
  }

  const grouped = groupByDate(transactions);

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([dateKey, txs]) => {
        const dayTotal = txs.reduce(
          (acc, tx) => acc + (tx.type === 'income' ? tx.amount : -tx.amount),
          0
        );

        return (
          <div key={dateKey}>
            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {getRelativeDate(dateKey)}
              </span>
              <span
                className={`text-xs font-medium ${
                  dayTotal >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {dayTotal >= 0 ? '+' : ''}
                {formatCurrency(dayTotal)}
              </span>
            </div>
            <div className="glass-card overflow-hidden">
              {txs.map((tx) => (
                <TransactionItem key={tx.id} transaction={tx} onDelete={onDelete} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
