import React from 'react';

interface InputProps {
  label?: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  error?: string;
  className?: string;
  options?: { value: string; label: string }[];
  textarea?: boolean;
  min?: number;
  step?: string;
}

export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon,
  error,
  className = '',
  options,
  textarea,
  min,
  step,
}: InputProps) {
  const baseClasses = `
    w-full bg-dark-700 border rounded-xl px-4 py-2.5
    text-[var(--text-primary)] placeholder-gray-500
    focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20
    transition-all duration-200
    ${error ? 'border-rose-500/50' : 'border-dark-600'}
    ${icon ? 'pl-10' : ''}
  `;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-400">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            {icon}
          </span>
        )}
        {options ? (
          <select
            value={value}
            onChange={onChange}
            className={`${baseClasses} appearance-none cursor-pointer`}
          >
            <option value="" disabled>
              {placeholder || 'Выберите...'}
            </option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : textarea ? (
          <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={3}
            className={`${baseClasses} resize-none`}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            min={min}
            step={step}
            className={baseClasses}
          />
        )}
      </div>
      {error && <p className="text-sm text-rose-400">{error}</p>}
    </div>
  );
}
