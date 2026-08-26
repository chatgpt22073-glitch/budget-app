import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Transaction } from '../../types';
import { calculateMonthlyTotals } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import Card from '../ui/Card';

interface IncomeExpenseChartProps {
  transactions: Transaction[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-800 border border-dark-600 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-400 mb-1 capitalize">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function IncomeExpenseChart({ transactions }: IncomeExpenseChartProps) {
  const data = calculateMonthlyTotals(transactions);

  return (
    <Card>
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Доходы vs Расходы</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 11 }}
              tickFormatter={(v) => `${Math.round(v / 1000)}к`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#252836' }} />
            <Legend
              formatter={(value) => (
                <span className="text-xs text-gray-400">{value}</span>
              )}
            />
            <Bar
              dataKey="income"
              name="Доходы"
              fill="#10b981"
              radius={[6, 6, 0, 0]}
              barSize={20}
            />
            <Bar
              dataKey="expense"
              name="Расходы"
              fill="#f43f5e"
              radius={[6, 6, 0, 0]}
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
