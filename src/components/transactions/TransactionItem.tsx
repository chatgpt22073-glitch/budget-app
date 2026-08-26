import React from 'react';
import {
  Utensils, Car, Film, Home, Heart, Smartphone, Shirt, BookOpen,
  Package, Wallet, Laptop, TrendingUp, Gift, Target, Sparkles,
  ShoppingBag, Coffee, Plane, Music, Gamepad2, Wrench, Zap, Shield,
} from 'lucide-react';
import { Transaction } from '../../types';
import { useBudget } from '../../context/BudgetContext';
import { formatCurrency, formatDateShort } from '../../utils/formatters';
import { Trash2 } from 'lucide-react';

export const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Utensils, Car, Film, Home, Heart, Smartphone, Shirt, BookOpen,
  Package, Wallet, Laptop, TrendingUp, Gift, Target, Sparkles,
  ShoppingBag, Coffee, Plane, Music, Gamepad2, Wrench, Zap, Shield,
};

export const COLOR_BG_MAP: Record<string, string> = {
  emerald: 'bg-emerald-500/10 text-emerald-400',
  blue: 'bg-blue-500/10 text-blue-400',
  purple: 'bg-purple-500/10 text-purple-400',
  amber: 'bg-amber-500/10 text-amber-400',
  rose: 'bg-rose-500/10 text-rose-400',
  violet: 'bg-violet-500/10 text-violet-400',
  pink: 'bg-pink-500/10 text-pink-400',
  cyan: 'bg-cyan-500/10 text-cyan-400',
  gray: 'bg-gray-500/10 text-gray-400',
  teal: 'bg-teal-500/10 text-teal-400',
};

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export default function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const { getCategoryById } = useBudget();
  const category = getCategoryById(transaction.categoryId);
  const IconComponent = category ? ICON_MAP[category.icon] : Package;
  const colorClasses = category ? (COLOR_BG_MAP[category.color] || COLOR_BG_MAP.gray) : COLOR_BG_MAP.gray;

  return (
    <div className="group flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-dark-700/50 transition-all duration-200">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses}`}>
        {IconComponent && <IconComponent size={18} />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--text-primary)] truncate">{transaction.description}</p>
        <p className="text-xs text-gray-500">
          {category?.name || 'Без категории'} · {formatDateShort(transaction.date)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={`text-sm font-semibold ${
            transaction.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {transaction.type === 'income' ? '+' : '−'}
          {formatCurrency(transaction.amount)}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(transaction.id);
          }}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
