import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  glass?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-6',
};

export default function Card({
  children,
  className = '',
  onClick,
  glass = true,
  padding = 'md',
}: CardProps) {
  const base = glass
    ? 'bg-dark-800/80 backdrop-blur-xl border border-dark-600 rounded-2xl'
    : 'bg-dark-800 border border-dark-600 rounded-2xl';

  const interactive = onClick
    ? 'hover:bg-dark-700/80 transition-all duration-200 cursor-pointer'
    : '';

  return (
    <div
      className={`${base} ${paddingMap[padding]} ${interactive} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
