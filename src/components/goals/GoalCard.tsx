import { Goal } from '../../types';
import { formatCurrency, getDaysLeft, getDailyTarget } from '../../utils/formatters';
import { ICON_MAP, COLOR_BG_MAP } from '../transactions/TransactionItem';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Clock, TrendingUp } from 'lucide-react';

interface GoalCardProps {
  goal: Goal;
  onContribute: (goalId: string) => void;
  onEdit: (goal: Goal) => void;
}

export default function GoalCard({ goal, onContribute, onEdit }: GoalCardProps) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const daysLeft = getDaysLeft(goal.deadline);
  const dailyTarget = getDailyTarget(goal.targetAmount, goal.currentAmount, goal.deadline);
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

  const IconComponent = ICON_MAP[goal.icon] || ICON_MAP.Target;
  const colorClasses = COLOR_BG_MAP[goal.color] || COLOR_BG_MAP.emerald;

  const statusBadge = {
    active: { variant: 'info' as const, label: 'Активна' },
    completed: { variant: 'success' as const, label: 'Достигнута ✓' },
    overdue: { variant: 'danger' as const, label: 'Просрочена' },
  };
  const badge = statusBadge[goal.status];

  const progressColor =
    goal.status === 'completed' ? 'emerald' :
    goal.status === 'overdue' ? 'rose' :
    goal.color;

  return (
    <div
      className={`glass-card p-5 space-y-4 transition-all duration-200 hover:border-dark-500 cursor-pointer ${
        goal.status === 'completed' ? 'border-emerald-500/20' : ''
      }`}
      onClick={() => onEdit(goal)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses}`}>
            {IconComponent && <IconComponent size={18} />}
          </div>
          <h4 className="text-sm font-semibold text-white">{goal.name}</h4>
        </div>
        <Badge variant={badge.variant}>{badge.label}</Badge>
      </div>

      <div>
        <ProgressBar
          value={progress}
          color={progressColor}
          size="md"
          showLabel
          label={`${formatCurrency(goal.currentAmount)} из ${formatCurrency(goal.targetAmount)}`}
        />
      </div>

      {goal.status === 'active' && (
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-dark-700 rounded-xl py-2 px-1">
            <p className="text-xs text-gray-500">Осталось</p>
            <p className="text-sm font-semibold text-white">{formatCurrency(remaining)}</p>
          </div>
          <div className="bg-dark-700 rounded-xl py-2 px-1">
            <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
              <Clock size={10} /> Дней
            </p>
            <p className="text-sm font-semibold text-white">{daysLeft}</p>
          </div>
          <div className="bg-dark-700 rounded-xl py-2 px-1">
            <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
              <TrendingUp size={10} /> В день
            </p>
            <p className="text-sm font-semibold text-white">{formatCurrency(dailyTarget)}</p>
          </div>
        </div>
      )}

      {goal.status === 'active' && (
        <div onClick={(e) => e.stopPropagation()}>
        <Button
          variant="secondary"
          size="sm"
          fullWidth
          onClick={() => onContribute(goal.id)}
        >
          Пополнить
        </Button>
        </div>
      )}
    </div>
  );
}
