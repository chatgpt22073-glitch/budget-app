import { useState } from 'react';
import { Category } from '../../types';
import { useBudget } from '../../context/BudgetContext';
import { calculateCategorySpending, groupByCategory } from '../../utils/calculations';
import CategoryCard from './CategoryCard';

interface CategoryListProps {
  categories: Category[];
  onEdit: (category: Category) => void;
}

type TabFilter = 'expense' | 'income' | 'all';

export default function CategoryList({ categories, onEdit }: CategoryListProps) {
  const { transactions } = useBudget();
  const [tab, setTab] = useState<TabFilter>('expense');

  const byCategory = groupByCategory(transactions.filter((t) => t.type === 'expense'));

  const filtered = tab === 'all'
    ? categories
    : categories.filter((c) => c.type === tab);

  const tabs: { value: TabFilter; label: string }[] = [
    { value: 'expense', label: 'Расходы' },
    { value: 'income', label: 'Доходы' },
    { value: 'all', label: 'Все' },
  ];

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {tabs.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              tab === value
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'text-gray-400 hover:text-white bg-dark-700 border border-dark-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-8">Нет категорий</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cat) => {
            const spent = calculateCategorySpending(transactions, cat.id, 'month');
            const count = byCategory[cat.id]?.count || 0;
            return (
              <CategoryCard
                key={cat.id}
                category={cat}
                spent={spent}
                transactionCount={count}
                onClick={() => onEdit(cat)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
