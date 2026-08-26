import { useState } from 'react';
import { Goal } from '../../types';
import { ICON_MAP } from '../transactions/TransactionItem';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface GoalFormProps {
  goal?: Goal;
  onSubmit: (g: Omit<Goal, 'id' | 'createdAt' | 'status'>) => void;
  onClose: () => void;
}

const GOAL_ICONS = ['Target', 'Plane', 'Laptop', 'Home', 'Car', 'Gift', 'Heart', 'Shield', 'Music', 'Coffee', 'ShoppingBag', 'BookOpen'];

const COLORS = [
  { name: 'emerald', bg: 'bg-emerald-500' },
  { name: 'blue', bg: 'bg-blue-500' },
  { name: 'purple', bg: 'bg-purple-500' },
  { name: 'amber', bg: 'bg-amber-500' },
  { name: 'rose', bg: 'bg-rose-500' },
  { name: 'violet', bg: 'bg-violet-500' },
  { name: 'pink', bg: 'bg-pink-500' },
  { name: 'cyan', bg: 'bg-cyan-500' },
];

export default function GoalForm({ goal, onSubmit, onClose }: GoalFormProps) {
  const [name, setName] = useState(goal?.name || '');
  const [targetAmount, setTargetAmount] = useState(goal?.targetAmount?.toString() || '');
  const [deadline, setDeadline] = useState(
    goal?.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : ''
  );
  const [icon, setIcon] = useState(goal?.icon || 'Target');
  const [color, setColor] = useState(goal?.color || 'emerald');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(targetAmount);
    if (!name.trim() || !amount || !deadline) return;

    onSubmit({
      name: name.trim(),
      targetAmount: amount,
      currentAmount: goal?.currentAmount || 0,
      deadline: new Date(deadline).toISOString(),
      icon,
      color,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Название цели"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Например: Отпуск в Турции"
      />

      <Input
        label="Целевая сумма"
        type="number"
        value={targetAmount}
        onChange={(e) => setTargetAmount(e.target.value)}
        placeholder="0"
        min={0}
      />

      <Input
        label="Дедлайн"
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Иконка</label>
        <div className="grid grid-cols-6 gap-2">
          {GOAL_ICONS.map((iconName) => {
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
          {COLORS.map((c) => (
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

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" onClick={onClose} className="flex-1">
          Отмена
        </Button>
        <Button
          type="submit"
          variant="primary"
          className="flex-1"
          disabled={!name.trim() || !targetAmount || !deadline}
        >
          {goal ? 'Сохранить' : 'Создать цель'}
        </Button>
      </div>
    </form>
  );
}
