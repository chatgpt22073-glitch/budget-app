import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Transaction, Category } from '../../types';
import { useBudget } from '../../context/BudgetContext';
import { getTopCategories } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import Card from '../ui/Card';

interface MonthlyChartProps {
  transactions: Transaction[];
}

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'];

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-800 border border-dark-600 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-400">{payload[0].payload.name}</p>
      <p className="text-sm font-semibold text-white">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

export default function MonthlyChart({ transactions }: MonthlyChartProps) {
  const { categories } = useBudget();
  const topCats = getTopCategories(transactions, categories, 7);

  const data = topCats.map((item) => ({
    name: item.category.name,
    value: item.total,
  }));

  if (data.length === 0) {
    return (
      <Card>
        <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Расходы по категориям</h3>
        <p className="text-gray-500 text-sm text-center py-8">Нет данных</p>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Расходы по категориям</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 11 }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={50}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 11 }}
              tickFormatter={(v) => `${Math.round(v / 1000)}к`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#252836' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={32}>
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
