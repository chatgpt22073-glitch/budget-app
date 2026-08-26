import { Transaction, TimePeriod } from '../types';

const MONTHS_RU = [
  'янв', 'фев', 'мар', 'апр', 'май', 'июн',
  'июл', 'авг', 'сен', 'окт', 'ноя', 'дек',
];

const MONTHS_FULL_RU = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

export function formatCurrency(amount: number, currency = '₽'): string {
  const formatted = Math.abs(amount)
    .toFixed(0)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const sign = amount < 0 ? '−' : '';
  return `${sign}${formatted} ${currency}`;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getDate()} ${MONTHS_RU[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateShort(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getDate()} ${MONTHS_RU[d.getMonth()]}`;
}

export function formatDateFull(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getDate()} ${MONTHS_FULL_RU[d.getMonth()]} ${d.getFullYear()}`;
}

export function getRelativeDate(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.floor((today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

  if (diff === 0) return 'Сегодня';
  if (diff === 1) return 'Вчера';
  if (diff === 2) return 'Позавчера';
  return formatDate(dateStr);
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function getDaysLeft(deadline: string): number {
  const now = new Date();
  const end = new Date(deadline);
  const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

export function getDailyTarget(
  targetAmount: number,
  currentAmount: number,
  deadline: string
): number {
  const days = getDaysLeft(deadline);
  if (days <= 0) return 0;
  const remaining = targetAmount - currentAmount;
  if (remaining <= 0) return 0;
  return Math.ceil(remaining / days);
}

export function getMonthName(monthIndex: number): string {
  return MONTHS_RU[monthIndex] || '';
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return 'Доброй ночи 🌙';
  if (hour < 12) return 'Доброе утро ☀️';
  if (hour < 18) return 'Добрый день 👋';
  return 'Добрый вечер 🌆';
}

export function getPeriodDays(period: TimePeriod): number {
  switch (period) {
    case 'week': return 7;
    case 'month': return 30;
    case 'year': return 365;
    case 'all': return Infinity;
  }
}
