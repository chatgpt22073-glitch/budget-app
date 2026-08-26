import { useMemo } from 'react';
import { Transaction } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import Card from '../ui/Card';

interface HeatMapProps {
  transactions: Transaction[];
}

function getWeeksData(transactions: Transaction[]) {
  const now = new Date();
  const weeks: { date: Date; amount: number; count: number }[][] = [];
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const dayOfWeek = startOfMonth.getDay() === 0 ? 6 : startOfMonth.getDay() - 1;

  let currentWeek: { date: Date; amount: number; count: number }[] = [];

  for (let i = 0; i < dayOfWeek; i++) {
    currentWeek.push({ date: new Date(0), amount: -1, count: 0 });
  }

  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(now.getFullYear(), now.getMonth(), day);
    const dateKey = date.toISOString().split('T')[0];

    let amount = 0;
    let count = 0;
    for (const tx of transactions) {
      const txDate = new Date(tx.date).toISOString().split('T')[0];
      if (txDate === dateKey && tx.type === 'expense') {
        amount += tx.amount;
        count++;
      }
    }

    currentWeek.push({ date, amount, count });

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push({ date: new Date(0), amount: -1, count: 0 });
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

const DAY_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function getIntensity(amount: number, max: number): string {
  if (amount <= 0) return 'bg-[var(--bg-elevated)]';
  const ratio = amount / max;
  if (ratio < 0.25) return 'bg-emerald-500/20';
  if (ratio < 0.5) return 'bg-emerald-500/40';
  if (ratio < 0.75) return 'bg-amber-500/50';
  return 'bg-rose-500/60';
}

export default function HeatMap({ transactions }: HeatMapProps) {
  const weeks = useMemo(() => getWeeksData(transactions), [transactions]);

  const maxAmount = useMemo(() => {
    let max = 0;
    for (const week of weeks) {
      for (const day of week) {
        if (day.amount > max) max = day.amount;
      }
    }
    return max || 1;
  }, [weeks]);

  const monthName = new Date().toLocaleDateString('ru-RU', { month: 'long' });

  return (
    <Card>
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">
        Тепловая карта — {monthName}
      </h3>

      <div className="flex gap-2">
        <div className="flex flex-col gap-1 pt-7">
          {DAY_LABELS.map((d) => (
            <div key={d} className="h-8 flex items-center text-[10px] text-[var(--text-muted)]">
              {d}
            </div>
          ))}
        </div>

        <div className="flex-1">
          <div className="flex gap-1 mb-1">
            {weeks.map((_, i) => (
              <div key={i} className="flex-1 text-center text-[10px] text-[var(--text-muted)]">
                Нед {i + 1}
              </div>
            ))}
          </div>

          <div className="flex gap-1">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex-1 flex flex-col gap-1">
                {week.map((day, di) => {
                  if (day.amount < 0) {
                    return <div key={di} className="h-8 rounded-lg bg-transparent" />;
                  }

                  const today = new Date();
                  const isToday =
                    day.date.getDate() === today.getDate() &&
                    day.date.getMonth() === today.getMonth();
                  const isFuture = day.date > today;

                  return (
                    <div
                      key={di}
                      className={`group relative h-8 rounded-lg transition-all duration-200 flex items-center justify-center text-[10px] font-medium cursor-default ${
                        isFuture
                          ? 'bg-[var(--bg-elevated)]/50 text-[var(--text-muted)]'
                          : `${getIntensity(day.amount, maxAmount)} text-[var(--text-primary)]`
                      } ${isToday ? 'ring-2 ring-emerald-500/50' : ''}`}
                    >
                      {day.date.getDate()}
                      {!isFuture && day.amount > 0 && (
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg px-2 py-1 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                          <p className="text-[10px] text-[var(--text-secondary)]">
                            {day.date.getDate()}{' '}
                            {day.date.toLocaleDateString('ru-RU', { month: 'short' })}
                          </p>
                          <p className="text-xs font-semibold text-rose-400">
                            {formatCurrency(day.amount)}
                          </p>
                          <p className="text-[10px] text-[var(--text-muted)]">
                            {day.count} операций
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 justify-end">
        <span className="text-[10px] text-[var(--text-muted)]">Меньше</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded bg-[var(--bg-elevated)]" />
          <div className="w-4 h-4 rounded bg-emerald-500/20" />
          <div className="w-4 h-4 rounded bg-emerald-500/40" />
          <div className="w-4 h-4 rounded bg-amber-500/50" />
          <div className="w-4 h-4 rounded bg-rose-500/60" />
        </div>
        <span className="text-[10px] text-[var(--text-muted)]">Больше</span>
      </div>
    </Card>
  );
}
