import { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface RecurringFormProps {
  onSubmit: (data: {
    name: string;
    amount: number;
    categoryId: string;
    type: 'income' | 'expense';
    frequency: 'weekly' | 'monthly' | 'yearly';
    nextDate: string;
    isActive: boolean;
  }) => void;
  onClose: () => void;
}

export default function RecurringForm({ onSubmit, onClose }: RecurringFormProps) {
  const { categories } = useBudget();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [categoryId, setCategoryId] = useState('');
  const [frequency, setFrequency] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');
  const [nextDate, setNextDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredCategories = categories.filter((c) => c.type === type || c.type === 'both');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!name.trim() || !numAmount || !categoryId) return;

    onSubmit({
      name: name.trim(),
      amount: numAmount,
      categoryId,
      type,
      frequency,
      nextDate: new Date(nextDate).toISOString(),
      isActive: true,
    });
    onClose();
  };

  const freqOptions = [
    { value: 'weekly', label: 'Неделя' },
    { value: 'monthly', label: 'Месяц' },
    { value: 'yearly', label: 'Год' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { setType('expense'); setCategoryId(''); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            type === 'expense'
              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              : 'bg-dark-700 text-gray-400 border border-dark-600'
          }`}
        >
          Расход
        </button>
        <button
          type="button"
          onClick={() => { setType('income'); setCategoryId(''); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            type === 'income'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-dark-700 text-gray-400 border border-dark-600'
          }`}
        >
          Доход
        </button>
      </div>

      <Input
        label="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Например: Подписка Яндекс.Плюс"
      />

      <Input
        label="Сумма"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0"
        min={0}
      />

      <Input
        label="Категория"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        options={filteredCategories.map((c) => ({ value: c.id, label: c.name }))}
        placeholder="Выберите категорию"
      />

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Частота</label>
        <div className="flex gap-2">
          {freqOptions.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setFrequency(value as typeof frequency)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                frequency === value
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-dark-700 text-gray-400 border border-dark-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Первый платёж"
        type="date"
        value={nextDate}
        onChange={(e) => setNextDate(e.target.value)}
      />

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" onClick={onClose} className="flex-1">
          Отмена
        </Button>
        <Button
          type="submit"
          variant="primary"
          className="flex-1"
          disabled={!name.trim() || !amount || !categoryId}
        >
          Создать
        </Button>
      </div>
    </form>
  );
}
