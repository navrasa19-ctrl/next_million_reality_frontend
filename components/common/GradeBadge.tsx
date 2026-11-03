import React from 'react';

interface GradeBadgeProps {
  grade: 'A' | 'B' | 'C' | 'D' | string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const GradeBadge: React.FC<GradeBadgeProps> = ({ grade, size = 'md', className = '' }) => {
  const getColors = () => {
    switch (grade) {
      case 'A':
        return 'text-[#f0cf7a] border-[#d9a94f] bg-[#d9a94f]/10';
      case 'B':
        return 'text-amber-300 border-amber-500/50 bg-amber-500/10';
      case 'C':
        return 'text-orange-300 border-orange-500/50 bg-orange-500/10';
      case 'D':
        return 'text-rose-300 border-rose-500/50 bg-rose-500/10';
      default:
        return 'text-[var(--muted)] border-[var(--line)] bg-[var(--soft)]';
    }
  };

  const getSize = () => {
    switch (size) {
      case 'sm':
        return 'text-[10px] px-2 py-0.5';
      case 'lg':
        return 'text-sm px-3.5 py-1.5 font-bold';
      case 'md':
      default:
        return 'text-xs px-2.5 py-1 font-semibold';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1 uppercase tracking-wider rounded border ${getColors()} ${getSize()} ${className}`}
    >
      <span>Grade</span>
      <strong>{grade}</strong>
    </span>
  );
};

