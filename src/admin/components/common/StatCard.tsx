import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'slate';
  description?: string;
}

const colorMap = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', iconBg: 'bg-blue-100' },
  green: { bg: 'bg-emerald-50', text: 'text-emerald-600', iconBg: 'bg-emerald-100' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600', iconBg: 'bg-purple-100' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', iconBg: 'bg-orange-100' },
  red: { bg: 'bg-red-50', text: 'text-red-600', iconBg: 'bg-red-100' },
  slate: { bg: 'bg-slate-50', text: 'text-slate-600', iconBg: 'bg-slate-100' },
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color = 'blue',
  description,
}) => {
  const c = colorMap[color];
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5 flex items-start gap-2.5 sm:gap-4 hover:border-slate-300 transition-colors min-w-0">
      <div className={`${c.iconBg} ${c.text} rounded-lg sm:rounded-xl p-2 sm:p-3 shrink-0 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-slate-500 text-xs sm:text-sm leading-snug truncate">{title}</p>
        <p className="text-lg sm:text-2xl font-bold text-slate-800 mt-0.5 leading-tight">{value}</p>
        {description && <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 truncate">{description}</p>}
      </div>
    </div>
  );
};
