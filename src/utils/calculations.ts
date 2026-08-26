import { Transaction, Category, TimePeriod } from '../types';
import { getMonthName } from './formatters';

export function filterByPeriod(transactions: Transaction[], period: TimePeriod): Transaction[] {
  if (period === 'all') return transactions;

  const now = new Date();
  let startDate: Date;

  switch (period) {
    case 'week':
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
      break;
    case 'month':
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case 'year':
      startDate = new Date(now.getFullYear(), 0, 1);
      break;
  }

  return transactions.filter((tx) => new Date(tx.date) >= startDate);
}

export function groupByDate(transactions: Transaction[]): Record<string, Transaction[]> {
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const groups: Record<string, Transaction[]> = {};
  for (const tx of sorted) {
    const dateKey = new Date(tx.date).toISOString().split('T')[0];
    if (!groups[dateKey]) groups[dateKey] = [];
    groups[dateKey].push(tx);
  }
  return groups;
}

export function groupByCategory(
  transactions: Transaction[]
): Record<string, { total: number; count: number }> {
  const groups: Record<string, { total: number; count: number }> = {};
  for (const tx of transactions) {
    if (!groups[tx.categoryId]) groups[tx.categoryId] = { total: 0, count: 0 };
    groups[tx.categoryId].total += tx.amount;
    groups[tx.categoryId].count += 1;
  }
  return groups;
}

export function calculateCategorySpending(
  transactions: Transaction[],
  categoryId: string,
  period: TimePeriod = 'month'
): number {
  const filtered = filterByPeriod(transactions, period);
  return filtered
    .filter((tx) => tx.categoryId === categoryId && tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);
}

export function calculateDailySpending(
  transactions: Transaction[],
  days = 7
): { date: string; amount: number }[] {
  const now = new Date();
  const result: { date: string; amount: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const dateKey = d.toISOString().split('T')[0];
    const dayTotal = transactions
      .filter((tx) => {
        const txDate = new Date(tx.date).toISOString().split('T')[0];
        return txDate === dateKey && tx.type === 'expense';
      })
      .reduce((sum, tx) => sum + tx.amount, 0);

    const dayNum = d.getDate();
    const monthShort = getMonthName(d.getMonth());
    result.push({ date: `${dayNum} ${monthShort}`, amount: dayTotal });
  }

  return result;
}

export function calculateMonthlyTotals(
  transactions: Transaction[]
): { month: string; income: number; expense: number }[] {
  const now = new Date();
  const result: { month: string; income: number; expense: number }[] = [];

  for (let i = 5; i >= 0; i--) {
    const targetMonth = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = `${targetMonth.getFullYear()}-${String(targetMonth.getMonth() + 1).padStart(2, '0')}`;
    const monthLabel = getMonthName(targetMonth.getMonth());

    let income = 0;
    let expense = 0;

    for (const tx of transactions) {
      const txDate = new Date(tx.date);
      const txMonthKey = `${txDate.getFullYear()}-${String(txDate.getMonth() + 1).padStart(2, '0')}`;
      if (txMonthKey === monthKey) {
        if (tx.type === 'income') income += tx.amount;
        else expense += tx.amount;
      }
    }

    result.push({ month: monthLabel, income, expense });
  }

  return result;
}

export function getTopCategories(
  transactions: Transaction[],
  categories: Category[],
  limit = 5
): { category: Category; total: number; percentage: number }[] {
  const expenses = transactions.filter((tx) => tx.type === 'expense');
  const totalExpense = expenses.reduce((sum, tx) => sum + tx.amount, 0);
  const byCategory = groupByCategory(expenses);

  const items = Object.entries(byCategory)
    .map(([catId, data]) => {
      const category = categories.find((c) => c.id === catId);
      if (!category) return null;
      return {
        category,
        total: data.total,
        percentage: totalExpense > 0 ? (data.total / totalExpense) * 100 : 0,
      };
    })
    .filter(Boolean) as { category: Category; total: number; percentage: number }[];

  items.sort((a, b) => b.total - a.total);
  return items.slice(0, limit);
}
