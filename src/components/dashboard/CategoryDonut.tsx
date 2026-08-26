import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Transaction, Category } from '../../types';
import { getTopCategories } from '../../utils/calculations';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import Card from '../ui/Card';

interface CategoryDonutProps {
  transactions: Transaction[];
  categories: Category[];
}

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899'];

export default function CategoryDonut({ transactions, categories }: CategoryDonutProps) {
  const data = getTopCategories(transactions, categories, 6);
  const totalExpense = data.reduce((s, d) => s + d.total, 0);

  if (data.length === 0) {
    return (
      <Card>
        <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">По категориям</h3>
        <p className="text-gray-500 text-sm text-center py-8">Нет данных о расходах</p>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">По категориям</h3>
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="total"
                nameKey="category.name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                strokeWidth={0}
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xs text-gray-500">Всего</p>
            <p className="text-lg font-bold text-white">{formatCurrency(totalExpense)}</p>
          </div>
        </div>

        <div className="w-full mt-4 space-y-2">
          {data.map((item, i) => (
            <div key={item.category.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="text-gray-300">{item.category.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-500">{formatPercent(item.percentage)}</span>
                <span className="text-white font-medium">{formatCurrency(item.total)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
