import { Category, Transaction, Goal } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-food', name: 'Еда', icon: 'Utensils', color: 'emerald', type: 'expense', monthlyLimit: 15000 },
  { id: 'cat-transport', name: 'Транспорт', icon: 'Car', color: 'blue', type: 'expense', monthlyLimit: 5000 },
  { id: 'cat-entertainment', name: 'Развлечения', icon: 'Film', color: 'purple', type: 'expense', monthlyLimit: 8000 },
  { id: 'cat-housing', name: 'Жильё', icon: 'Home', color: 'amber', type: 'expense', monthlyLimit: 30000 },
  { id: 'cat-health', name: 'Здоровье', icon: 'Heart', color: 'rose', type: 'expense', monthlyLimit: 5000 },
  { id: 'cat-subscriptions', name: 'Подписки', icon: 'Smartphone', color: 'violet', type: 'expense', monthlyLimit: 3000 },
  { id: 'cat-clothing', name: 'Одежда', icon: 'Shirt', color: 'pink', type: 'expense', monthlyLimit: 10000 },
  { id: 'cat-education', name: 'Образование', icon: 'BookOpen', color: 'cyan', type: 'expense', monthlyLimit: 10000 },
  { id: 'cat-other-expense', name: 'Прочее', icon: 'Package', color: 'gray', type: 'expense' },
  { id: 'cat-salary', name: 'Зарплата', icon: 'Wallet', color: 'emerald', type: 'income' },
  { id: 'cat-freelance', name: 'Фриланс', icon: 'Laptop', color: 'blue', type: 'income' },
  { id: 'cat-investments', name: 'Инвестиции', icon: 'TrendingUp', color: 'amber', type: 'income' },
  { id: 'cat-gifts', name: 'Подарки', icon: 'Gift', color: 'pink', type: 'income' },
  { id: 'cat-other-income', name: 'Прочее', icon: 'Package', color: 'gray', type: 'income' },
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export const DEMO_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', type: 'income', amount: 120000, categoryId: 'cat-salary', description: 'Зарплата за август', date: daysAgo(1), createdAt: daysAgo(1) },
  { id: 'tx-2', type: 'expense', amount: 4500, categoryId: 'cat-food', description: 'Продукты в Перекрёстке', date: daysAgo(1), createdAt: daysAgo(1) },
  { id: 'tx-3', type: 'expense', amount: 30000, categoryId: 'cat-housing', description: 'Аренда квартиры', date: daysAgo(2), createdAt: daysAgo(2) },
  { id: 'tx-4', type: 'expense', amount: 1200, categoryId: 'cat-transport', description: 'Яндекс.Такси', date: daysAgo(2), createdAt: daysAgo(2) },
  { id: 'tx-5', type: 'expense', amount: 2500, categoryId: 'cat-entertainment', description: 'Кино + ужин', date: daysAgo(3), createdAt: daysAgo(3) },
  { id: 'tx-6', type: 'expense', amount: 890, categoryId: 'cat-subscriptions', description: 'Яндекс.Плюс', date: daysAgo(4), createdAt: daysAgo(4) },
  { id: 'tx-7', type: 'income', amount: 35000, categoryId: 'cat-freelance', description: 'Проект для клиента', date: daysAgo(5), createdAt: daysAgo(5) },
  { id: 'tx-8', type: 'expense', amount: 3200, categoryId: 'cat-food', description: 'Ресторан с друзьями', date: daysAgo(5), createdAt: daysAgo(5) },
  { id: 'tx-9', type: 'expense', amount: 1500, categoryId: 'cat-health', description: 'Абонемент в зал', date: daysAgo(6), createdAt: daysAgo(6) },
  { id: 'tx-10', type: 'expense', amount: 7800, categoryId: 'cat-clothing', description: 'Кроссовки Nike', date: daysAgo(7), createdAt: daysAgo(7) },
  { id: 'tx-11', type: 'expense', amount: 650, categoryId: 'cat-transport', description: 'Метро — пополнение Тройки', date: daysAgo(8), createdAt: daysAgo(8) },
  { id: 'tx-12', type: 'expense', amount: 2100, categoryId: 'cat-food', description: 'Доставка Яндекс.Еда', date: daysAgo(9), createdAt: daysAgo(9) },
  { id: 'tx-13', type: 'income', amount: 8000, categoryId: 'cat-investments', description: 'Дивиденды', date: daysAgo(10), createdAt: daysAgo(10) },
  { id: 'tx-14', type: 'expense', amount: 4500, categoryId: 'cat-education', description: 'Курс по TypeScript', date: daysAgo(12), createdAt: daysAgo(12) },
  { id: 'tx-15', type: 'expense', amount: 1800, categoryId: 'cat-entertainment', description: 'Steam — новая игра', date: daysAgo(14), createdAt: daysAgo(14) },
  { id: 'tx-16', type: 'expense', amount: 950, categoryId: 'cat-food', description: 'Кофе и завтрак', date: daysAgo(0), createdAt: daysAgo(0) },
  { id: 'tx-17', type: 'expense', amount: 2400, categoryId: 'cat-subscriptions', description: 'ChatGPT Plus', date: daysAgo(15), createdAt: daysAgo(15) },
  { id: 'tx-18', type: 'income', amount: 5000, categoryId: 'cat-gifts', description: 'Подарок от родителей', date: daysAgo(20), createdAt: daysAgo(20) },
];

export const DEMO_GOALS: Goal[] = [
  {
    id: 'goal-1',
    name: 'Отпуск в Турции',
    targetAmount: 150000,
    currentAmount: 67000,
    deadline: new Date(new Date().getFullYear(), new Date().getMonth() + 3, 1).toISOString(),
    icon: 'Plane',
    color: 'blue',
    createdAt: daysAgo(60),
    status: 'active',
  },
  {
    id: 'goal-2',
    name: 'Новый MacBook',
    targetAmount: 200000,
    currentAmount: 125000,
    deadline: new Date(new Date().getFullYear(), new Date().getMonth() + 5, 1).toISOString(),
    icon: 'Laptop',
    color: 'violet',
    createdAt: daysAgo(90),
    status: 'active',
  },
  {
    id: 'goal-3',
    name: 'Подушка безопасности',
    targetAmount: 300000,
    currentAmount: 85000,
    deadline: new Date(new Date().getFullYear() + 1, 0, 1).toISOString(),
    icon: 'Shield',
    color: 'emerald',
    createdAt: daysAgo(120),
    status: 'active',
  },
];
