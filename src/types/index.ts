export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  categoryId: string;
  description: string;
  date: string;
  createdAt: string;
  accountId?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: 'income' | 'expense' | 'both';
  monthlyLimit?: number;
  isCustom?: boolean;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
  color: string;
  createdAt: string;
  status: 'active' | 'completed' | 'overdue';
}

export interface RecurringPayment {
  id: string;
  name: string;
  amount: number;
  categoryId: string;
  type: 'income' | 'expense';
  frequency: 'weekly' | 'monthly' | 'yearly';
  nextDate: string;
  isActive: boolean;
  createdAt: string;
  accountId?: string;
}

export interface Account {
  id: string;
  name: string;
  icon: string;
  color: string;
  isDefault: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export type TimePeriod = 'week' | 'month' | 'year' | 'all';

export interface BudgetContextType {
  transactions: Transaction[];
  categories: Category[];
  goals: Goal[];
  recurringPayments: RecurringPayment[];
  accounts: Account[];
  currency: string;
  geminiApiKey: string;
  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (cat: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, cat: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'status'>) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  contributeToGoal: (goalId: string, amount: number) => void;
  addRecurring: (r: Omit<RecurringPayment, 'id' | 'createdAt'>) => void;
  updateRecurring: (id: string, r: Partial<RecurringPayment>) => void;
  deleteRecurring: (id: string) => void;
  addAccount: (acc: Omit<Account, 'id'>) => void;
  updateAccount: (id: string, acc: Partial<Account>) => void;
  deleteAccount: (id: string) => void;
  setGeminiApiKey: (key: string) => void;
  getCategoryById: (id: string) => Category | undefined;
  getTransactionsByCategory: (categoryId: string) => Transaction[];
  getTransactionsByPeriod: (period: TimePeriod) => Transaction[];
  getTotalIncome: (period?: TimePeriod) => number;
  getTotalExpenses: (period?: TimePeriod) => number;
  getBalance: () => number;
  getAccountBalance: (accountId: string) => number;
}
