import React, { createContext, useContext, useCallback, useMemo, useEffect } from 'react';
import { Transaction, Category, Goal, RecurringPayment, Account, TimePeriod, BudgetContextType } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { filterByPeriod } from '../utils/calculations';
import { DEFAULT_CATEGORIES, DEMO_TRANSACTIONS, DEMO_GOALS } from '../utils/seedData';

const BudgetContext = createContext<BudgetContextType | null>(null);

const DEFAULT_ACCOUNTS: Account[] = [
  { id: 'acc-cash', name: 'Наличные', icon: 'Wallet', color: 'emerald', isDefault: true },
  { id: 'acc-card', name: 'Карта', icon: 'Smartphone', color: 'blue', isDefault: false },
];

export function useBudget(): BudgetContextType {
  const ctx = useContext(BudgetContext);
  if (!ctx) throw new Error('useBudget must be used within BudgetProvider');
  return ctx;
}

function getNextDate(current: string, frequency: 'weekly' | 'monthly' | 'yearly'): string {
  const d = new Date(current);
  if (frequency === 'weekly') d.setDate(d.getDate() + 7);
  else if (frequency === 'monthly') d.setMonth(d.getMonth() + 1);
  else d.setFullYear(d.getFullYear() + 1);
  return d.toISOString();
}

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('bf_transactions', DEMO_TRANSACTIONS);
  const [categories, setCategories] = useLocalStorage<Category[]>('bf_categories', DEFAULT_CATEGORIES);
  const [goals, setGoals] = useLocalStorage<Goal[]>('bf_goals', DEMO_GOALS);
  const [recurringPayments, setRecurringPayments] = useLocalStorage<RecurringPayment[]>('bf_recurring', []);
  const [accounts, setAccounts] = useLocalStorage<Account[]>('bf_accounts', DEFAULT_ACCOUNTS);
  const [geminiApiKey, setGeminiApiKeyRaw] = useLocalStorage<string>('bf_gemini_key', '');
  const currency = '₽';

  // Process recurring payments on mount
  useEffect(() => {
    const now = new Date();
    let hasChanges = false;
    const newTxs: Transaction[] = [];

    const updatedRecurring = recurringPayments.map((r) => {
      if (!r.isActive) return r;
      let next = new Date(r.nextDate);
      const updated = { ...r };

      while (next <= now) {
        newTxs.push({
          id: crypto.randomUUID(),
          type: r.type,
          amount: r.amount,
          categoryId: r.categoryId,
          description: `${r.name} (авто)`,
          date: next.toISOString(),
          createdAt: new Date().toISOString(),
          accountId: r.accountId,
        });
        updated.nextDate = getNextDate(next.toISOString(), r.frequency);
        next = new Date(updated.nextDate);
        hasChanges = true;
      }

      return updated;
    });

    if (hasChanges) {
      setTransactions((prev) => [...newTxs, ...prev]);
      setRecurringPayments(updatedRecurring);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addTransaction = useCallback(
    (tx: Omit<Transaction, 'id' | 'createdAt'>) => {
      const newTx: Transaction = {
        ...tx,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setTransactions((prev) => [newTx, ...prev]);

      if (tx.type === 'expense') {
        const cat = categories.find((c) => c.id === tx.categoryId);
        if (cat?.monthlyLimit) {
          const now = new Date();
          const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
          const monthSpent = transactions
            .filter((t) => t.categoryId === tx.categoryId && t.type === 'expense' && new Date(t.date) >= monthStart)
            .reduce((s, t) => s + t.amount, 0) + tx.amount;
          const pct = (monthSpent / cat.monthlyLimit) * 100;

          if (pct > 100) {
            window.dispatchEvent(new CustomEvent('bf-toast', {
              detail: { type: 'danger', title: `Лимит превышен: ${cat.name}`, message: `Потрачено ${Math.round(pct)}% от лимита` },
            }));
          } else if (pct >= 80) {
            window.dispatchEvent(new CustomEvent('bf-toast', {
              detail: { type: 'warning', title: `${cat.name}: ${Math.round(pct)}% лимита`, message: 'Скоро будет превышен месячный лимит' },
            }));
          }
        }
      }
    },
    [setTransactions, categories, transactions]
  );

  const updateTransaction = useCallback(
    (id: string, updates: Partial<Transaction>) => {
      setTransactions((prev) =>
        prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx))
      );
    },
    [setTransactions]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    },
    [setTransactions]
  );

  const addCategory = useCallback(
    (cat: Omit<Category, 'id'>) => {
      const newCat: Category = { ...cat, id: crypto.randomUUID(), isCustom: true };
      setCategories((prev) => [...prev, newCat]);
    },
    [setCategories]
  );

  const updateCategory = useCallback(
    (id: string, updates: Partial<Category>) => {
      setCategories((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
      );
    },
    [setCategories]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    },
    [setCategories]
  );

  const addGoal = useCallback(
    (goal: Omit<Goal, 'id' | 'createdAt' | 'status'>) => {
      const newGoal: Goal = {
        ...goal,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        status: 'active',
      };
      setGoals((prev) => [...prev, newGoal]);
    },
    [setGoals]
  );

  const updateGoal = useCallback(
    (id: string, updates: Partial<Goal>) => {
      setGoals((prev) =>
        prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
      );
    },
    [setGoals]
  );

  const deleteGoal = useCallback(
    (id: string) => {
      setGoals((prev) => prev.filter((g) => g.id !== id));
    },
    [setGoals]
  );

  const contributeToGoal = useCallback(
    (goalId: string, amount: number) => {
      setGoals((prev) =>
        prev.map((g) => {
          if (g.id !== goalId) return g;
          const newAmount = g.currentAmount + amount;
          return {
            ...g,
            currentAmount: newAmount,
            status: newAmount >= g.targetAmount ? 'completed' : g.status,
          };
        })
      );
    },
    [setGoals]
  );

  // Recurring payments CRUD
  const addRecurring = useCallback(
    (r: Omit<RecurringPayment, 'id' | 'createdAt'>) => {
      const newR: RecurringPayment = {
        ...r,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setRecurringPayments((prev) => [...prev, newR]);
    },
    [setRecurringPayments]
  );

  const updateRecurring = useCallback(
    (id: string, updates: Partial<RecurringPayment>) => {
      setRecurringPayments((prev) =>
        prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
      );
    },
    [setRecurringPayments]
  );

  const deleteRecurring = useCallback(
    (id: string) => {
      setRecurringPayments((prev) => prev.filter((r) => r.id !== id));
    },
    [setRecurringPayments]
  );

  // Account CRUD
  const addAccount = useCallback(
    (acc: Omit<Account, 'id'>) => {
      const newAcc: Account = { ...acc, id: crypto.randomUUID() };
      setAccounts((prev) => [...prev, newAcc]);
    },
    [setAccounts]
  );

  const updateAccount = useCallback(
    (id: string, updates: Partial<Account>) => {
      setAccounts((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
      );
    },
    [setAccounts]
  );

  const deleteAccount = useCallback(
    (id: string) => {
      setAccounts((prev) => prev.filter((a) => a.id !== id));
    },
    [setAccounts]
  );

  const setGeminiApiKey = useCallback(
    (key: string) => setGeminiApiKeyRaw(key),
    [setGeminiApiKeyRaw]
  );

  const getCategoryById = useCallback(
    (id: string) => categories.find((c) => c.id === id),
    [categories]
  );

  const getTransactionsByCategory = useCallback(
    (categoryId: string) => transactions.filter((tx) => tx.categoryId === categoryId),
    [transactions]
  );

  const getTransactionsByPeriod = useCallback(
    (period: TimePeriod) => filterByPeriod(transactions, period),
    [transactions]
  );

  const getTotalIncome = useCallback(
    (period?: TimePeriod) => {
      const filtered = period ? filterByPeriod(transactions, period) : transactions;
      return filtered.filter((tx) => tx.type === 'income').reduce((s, tx) => s + tx.amount, 0);
    },
    [transactions]
  );

  const getTotalExpenses = useCallback(
    (period?: TimePeriod) => {
      const filtered = period ? filterByPeriod(transactions, period) : transactions;
      return filtered.filter((tx) => tx.type === 'expense').reduce((s, tx) => s + tx.amount, 0);
    },
    [transactions]
  );

  const getBalance = useCallback(
    () => getTotalIncome() - getTotalExpenses(),
    [getTotalIncome, getTotalExpenses]
  );

  const getAccountBalance = useCallback(
    (accountId: string) => {
      return transactions
        .filter((tx) => tx.accountId === accountId)
        .reduce((s, tx) => s + (tx.type === 'income' ? tx.amount : -tx.amount), 0);
    },
    [transactions]
  );

  const value = useMemo<BudgetContextType>(
    () => ({
      transactions,
      categories,
      goals,
      recurringPayments,
      accounts,
      currency,
      geminiApiKey,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      updateCategory,
      deleteCategory,
      addGoal,
      updateGoal,
      deleteGoal,
      contributeToGoal,
      addRecurring,
      updateRecurring,
      deleteRecurring,
      addAccount,
      updateAccount,
      deleteAccount,
      setGeminiApiKey,
      getCategoryById,
      getTransactionsByCategory,
      getTransactionsByPeriod,
      getTotalIncome,
      getTotalExpenses,
      getBalance,
      getAccountBalance,
    }),
    [
      transactions, categories, goals, recurringPayments, accounts, geminiApiKey,
      addTransaction, updateTransaction, deleteTransaction,
      addCategory, updateCategory, deleteCategory,
      addGoal, updateGoal, deleteGoal, contributeToGoal,
      addRecurring, updateRecurring, deleteRecurring,
      addAccount, updateAccount, deleteAccount,
      setGeminiApiKey, getCategoryById, getTransactionsByCategory,
      getTransactionsByPeriod, getTotalIncome, getTotalExpenses, getBalance, getAccountBalance,
    ]
  );

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}
