import React from 'react';

interface SectionBadgeProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const SectionBadge: React.FC<SectionBadgeProps> = ({ icon, children, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 ${className}`}>
      {icon}
      <span>{children}</span>
    </div>
  );
};

export default SectionBadge;
