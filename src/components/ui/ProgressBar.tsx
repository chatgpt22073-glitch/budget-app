interface ProgressBarProps {
  value: number;
  color?: string;
  size?: 'sm' | 'md';
  showLabel?: boolean;
  label?: string;
}

const colorMap: Record<string, string> = {
  emerald: 'bg-emerald-500',
  rose: 'bg-rose-500',
  amber: 'bg-amber-500',
  violet: 'bg-violet-500',
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
  cyan: 'bg-cyan-500',
  gray: 'bg-gray-500',
  teal: 'bg-teal-500',
};

export default function ProgressBar({
  value,
  color = 'emerald',
  size = 'md',
  showLabel = false,
  label,
}: ProgressBarProps) {
  const isOver = value > 100;
  const fillColor = isOver ? 'bg-rose-500' : (colorMap[color] || 'bg-emerald-500');
  const height = size === 'sm' ? 'h-1.5' : 'h-2.5';

  return (
    <div>
      {showLabel && (
        <div className="flex justify-between mb-1.5">
          <span className="text-sm text-gray-400">{label}</span>
          <span className={`text-sm font-medium ${isOver ? 'text-rose-400' : 'text-gray-300'}`}>
            {Math.round(value)}%
          </span>
        </div>
      )}
      <div className={`w-full bg-dark-700 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${fillColor} ${height} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}
