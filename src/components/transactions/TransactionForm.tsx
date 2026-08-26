import { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface TransactionFormProps {
  type?: 'income' | 'expense';
  onSubmit: (tx: {
    type: 'income' | 'expense';
    amount: number;
    categoryId: string;
    description: string;
    date: string;
  }) => void;
  onClose: () => void;
}

export default function TransactionForm({ type: initialType, onSubmit, onClose }: TransactionFormProps) {
  const { categories } = useBudget();
  const [txType, setTxType] = useState<'income' | 'expense'>(initialType || 'expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredCategories = categories.filter(
    (c) => c.type === txType || c.type === 'both'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!numAmount || !categoryId || !description.trim()) return;

    onSubmit({
      type: txType,
      amount: numAmount,
      categoryId,
      description: description.trim(),
      date: new Date(date).toISOString(),
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { setTxType('income'); setCategoryId(''); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            txType === 'income'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-dark-700 text-gray-400 border border-dark-600'
          }`}
        >
          Доход
        </button>
        <button
          type="button"
          onClick={() => { setTxType('expense'); setCategoryId(''); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            txType === 'expense'
              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              : 'bg-dark-700 text-gray-400 border border-dark-600'
          }`}
        >
          Расход
        </button>
      </div>

      <Input
        label="Сумма"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0"
        min={0}
        step="1"
      />

      <Input
        label="Категория"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        options={filteredCategories.map((c) => ({ value: c.id, label: c.name }))}
        placeholder="Выберите категорию"
      />

      <Input
        label="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="На что потрачено?"
      />

      <Input
        label="Дата"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" onClick={onClose} className="flex-1">
          Отмена
        </Button>
        <Button
          type="submit"
          variant="primary"
          className="flex-1"
          disabled={!amount || !categoryId || !description.trim()}
        >
          Добавить
        </Button>
      </div>
    </form>
  );
}
