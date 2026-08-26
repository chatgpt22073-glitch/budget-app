import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'default';
}

const variantStyles = {
  success: 'bg-emerald-500/10 text-emerald-400',
  danger: 'bg-rose-500/10 text-rose-400',
  warning: 'bg-amber-500/10 text-amber-400',
  info: 'bg-violet-500/10 text-violet-400',
  default: 'bg-dark-700 text-gray-400',
};

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
