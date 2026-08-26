import { Category } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { ICON_MAP, COLOR_BG_MAP } from '../transactions/TransactionItem';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';

interface CategoryCardProps {
  category: Category;
  spent: number;
  transactionCount: number;
  onClick: () => void;
}

export default function CategoryCard({
  category,
  spent,
  transactionCount,
  onClick,
}: CategoryCardProps) {
  const IconComponent = ICON_MAP[category.icon];
  const colorClasses = COLOR_BG_MAP[category.color] || COLOR_BG_MAP.gray;
  const hasLimit = category.monthlyLimit && category.monthlyLimit > 0;
  const progress = hasLimit ? (spent / category.monthlyLimit!) * 100 : 0;
  const isOverBudget = progress > 100;

  return (
    <div
      onClick={onClick}
      className="glass-card-hover p-5 space-y-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses}`}>
            {IconComponent && <IconComponent size={18} />}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{category.name}</p>
            <p className="text-xs text-gray-500">{transactionCount} операций</p>
          </div>
        </div>
        <Badge variant={category.type === 'income' ? 'success' : 'default'}>
          {category.type === 'income' ? 'Доход' : 'Расход'}
        </Badge>
      </div>

      {hasLimit ? (
        <div className="space-y-2">
          <ProgressBar
            value={progress}
            color={isOverBudget ? 'rose' : category.color}
            size="md"
            showLabel
            label={`${formatPercent(Math.min(progress, 999))} от лимита`}
          />
          <div className="flex justify-between text-xs">
            <span className={isOverBudget ? 'text-rose-400' : 'text-gray-400'}>
              {formatCurrency(spent)}
            </span>
            <span className="text-gray-500">
              из {formatCurrency(category.monthlyLimit!)}
            </span>
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-400">
          Потрачено: <span className="text-white font-medium">{formatCurrency(spent)}</span>
        </p>
      )}
    </div>
  );
}
