import { RecurringPayment } from '../../types';
import { useBudget } from '../../context/BudgetContext';
import { ICON_MAP, COLOR_BG_MAP } from '../transactions/TransactionItem';
import { formatCurrency, formatDateShort } from '../../utils/formatters';
import Badge from '../ui/Badge';
import { Repeat, Pause, Play, Trash2 } from 'lucide-react';

interface RecurringCardProps {
  payment: RecurringPayment;
  onToggle: (id: string, isActive: boolean) => void;
  onDelete: (id: string) => void;
}

const frequencyLabels: Record<string, string> = {
  weekly: 'Еженедельно',
  monthly: 'Ежемесячно',
  yearly: 'Ежегодно',
};

export default function RecurringCard({ payment, onToggle, onDelete }: RecurringCardProps) {
  const { getCategoryById } = useBudget();
  const category = getCategoryById(payment.categoryId);
  const IconComponent = category ? ICON_MAP[category.icon] : ICON_MAP.Package;
  const colorClasses = category ? (COLOR_BG_MAP[category.color] || COLOR_BG_MAP.gray) : COLOR_BG_MAP.gray;

  return (
    <div className={`glass-card p-4 transition-all ${!payment.isActive ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses}`}>
          {IconComponent && <IconComponent size={18} />}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[var(--text-primary)] truncate">{payment.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <Repeat size={10} />
              {frequencyLabels[payment.frequency]}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              · Следующий: {formatDateShort(payment.nextDate)}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className={`text-sm font-semibold ${payment.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {payment.type === 'income' ? '+' : '−'}{formatCurrency(payment.amount)}
          </span>
          <Badge variant={payment.isActive ? 'success' : 'default'}>
            {payment.isActive ? 'Активен' : 'Пауза'}
          </Badge>
        </div>
      </div>

      <div className="flex gap-2 mt-3 pt-3 border-t border-dark-600">
        <button
          onClick={() => onToggle(payment.id, !payment.isActive)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-dark-700 transition-all"
        >
          {payment.isActive ? <Pause size={12} /> : <Play size={12} />}
          {payment.isActive ? 'Пауза' : 'Включить'}
        </button>
        <button
          onClick={() => onDelete(payment.id)}
          className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
}
