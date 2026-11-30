import React from 'react';

interface StatusBadgeProps {
  value: boolean | string;
  trueLabel?: string;
  falseLabel?: string;
  variant?: 'active' | 'status';
}

const statusColors: Record<string, string> = {
  baru: 'bg-blue-100 text-blue-700',
  diproses: 'bg-yellow-100 text-yellow-700',
  selesai: 'bg-emerald-100 text-emerald-700',
  dibatalkan: 'bg-red-100 text-red-700',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  value,
  trueLabel = 'Aktif',
  falseLabel = 'Nonaktif',
}) => {
  if (typeof value === 'boolean') {
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
        }`}
      >
        {value ? trueLabel : falseLabel}
      </span>
    );
  }

  const colorClass = statusColors[value] ?? 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${colorClass}`}>
      {value}
    </span>
  );
};
