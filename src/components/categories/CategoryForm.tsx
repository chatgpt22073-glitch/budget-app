import { useState } from 'react';
import { Category } from '../../types';
import { ICON_MAP } from '../transactions/TransactionItem';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface CategoryFormProps {
  category?: Category;
  onSubmit: (cat: Omit<Category, 'id'>) => void;
  onClose: () => void;
}

const AVAILABLE_ICONS = [
  'Utensils', 'Car', 'Film', 'Home', 'Heart', 'Smartphone',
  'Shirt', 'BookOpen', 'Package', 'Wallet', 'Laptop', 'TrendingUp',
  'Gift', 'Target', 'ShoppingBag', 'Coffee', 'Plane', 'Music',
];

const AVAILABLE_COLORS = [
  { name: 'emerald', bg: 'bg-emerald-500' },
  { name: 'blue', bg: 'bg-blue-500' },
  { name: 'purple', bg: 'bg-purple-500' },
  { name: 'amber', bg: 'bg-amber-500' },
  { name: 'rose', bg: 'bg-rose-500' },
  { name: 'violet', bg: 'bg-violet-500' },
  { name: 'pink', bg: 'bg-pink-500' },
  { name: 'cyan', bg: 'bg-cyan-500' },
  { name: 'gray', bg: 'bg-gray-500' },
];

export default function CategoryForm({ category, onSubmit, onClose }: CategoryFormProps) {
  const [name, setName] = useState(category?.name || '');
  const [type, setType] = useState<'income' | 'expense'>(
    category?.type === 'income' ? 'income' : 'expense'
  );
  const [icon, setIcon] = useState(category?.icon || 'Package');
  const [color, setColor] = useState(category?.color || 'emerald');
  const [monthlyLimit, setMonthlyLimit] = useState(
    category?.monthlyLimit?.toString() || ''
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      type,
      icon,
      color,
      monthlyLimit: type === 'expense' && monthlyLimit ? parseFloat(monthlyLimit) : undefined,
      isCustom: true,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название категории"
      />

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Тип</label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
              type === 'expense'
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                : 'bg-dark-700 text-gray-400 border border-dark-600'
            }`}
          >
            Расход
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
              type === 'income'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-dark-700 text-gray-400 border border-dark-600'
            }`}
          >
            Доход
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Иконка</label>
        <div className="grid grid-cols-6 gap-2">
          {AVAILABLE_ICONS.map((iconName) => {
            const Icon = ICON_MAP[iconName];
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => setIcon(iconName)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  icon === iconName
                    ? 'bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400'
                    : 'bg-dark-700 border border-dark-600 text-gray-400 hover:text-white'
                }`}
              >
                {Icon && <Icon size={18} />}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Цвет</label>
        <div className="flex gap-2 flex-wrap">
          {AVAILABLE_COLORS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(c.name)}
              className={`w-8 h-8 rounded-full ${c.bg} transition-all ${
                color === c.name
                  ? 'ring-2 ring-offset-2 ring-offset-[#1A1D27] ring-white scale-110'
                  : 'opacity-60 hover:opacity-100'
              }`}
            />
          ))}
        </div>
      </div>

      {type === 'expense' && (
        <Input
          label="Месячный лимит (необязательно)"
          type="number"
          value={monthlyLimit}
          onChange={(e) => setMonthlyLimit(e.target.value)}
          placeholder="0"
          min={0}
        />
      )}

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" onClick={onClose} className="flex-1">
          Отмена
        </Button>
        <Button type="submit" variant="primary" className="flex-1" disabled={!name.trim()}>
          {category ? 'Сохранить' : 'Создать'}
        </Button>
      </div>
    </form>
  );
}
