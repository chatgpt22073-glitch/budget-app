import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Goal } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

interface GoalsPreviewProps {
  goals: Goal[];
}

export default function GoalsPreview({ goals }: GoalsPreviewProps) {
  const activeGoals = goals.filter((g) => g.status === 'active').slice(0, 3);

  if (activeGoals.length === 0) {
    return (
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-white">Финансовые цели</h3>
          <Link
            to="/goals"
            className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
          >
            Создать <ChevronRight size={16} />
          </Link>
        </div>
        <p className="text-gray-500 text-sm text-center py-4">
          Поставьте свою первую финансовую цель
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-white">Финансовые цели</h3>
        <Link
          to="/goals"
          className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
        >
          Все цели <ChevronRight size={16} />
        </Link>
      </div>
      <div className="space-y-4">
        {activeGoals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-primary)] font-medium">{goal.name}</span>
                <span className="text-xs text-gray-400">
                  {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                </span>
              </div>
              <ProgressBar
                value={progress}
                color={goal.color}
                size="sm"
              />
            </div>
          );
        })}
      </div>
    </Card>
  );
}
