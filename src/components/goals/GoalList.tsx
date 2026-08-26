import { useState } from 'react';
import { Goal } from '../../types';
import GoalCard from './GoalCard';
import { Target } from 'lucide-react';

interface GoalListProps {
  goals: Goal[];
  onContribute: (goalId: string) => void;
  onEdit: (goal: Goal) => void;
}

type TabFilter = 'active' | 'completed' | 'all';

export default function GoalList({ goals, onContribute, onEdit }: GoalListProps) {
  const [tab, setTab] = useState<TabFilter>('active');

  const filtered =
    tab === 'all'
      ? goals
      : goals.filter((g) => (tab === 'completed' ? g.status === 'completed' : g.status === 'active'));

  const tabs: { value: TabFilter; label: string }[] = [
    { value: 'active', label: 'Активные' },
    { value: 'completed', label: 'Достигнутые' },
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
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <Target size={48} strokeWidth={1} className="mb-3 text-gray-600" />
          <p className="text-base font-medium">Целей пока нет</p>
          <p className="text-sm mt-1">Создайте свою первую финансовую цель!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onContribute={onContribute}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
