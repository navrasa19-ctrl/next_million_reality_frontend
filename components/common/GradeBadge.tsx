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
        return 'text-[#F5E7C1] border-[#D9B878]/50 bg-[#D9B878]/10';
      case 'B':
        return 'text-amber-200 border-amber-500/40 bg-amber-500/10';
      case 'C':
        return 'text-orange-200 border-orange-500/40 bg-orange-500/10';
      case 'D':
        return 'text-rose-200 border-rose-500/40 bg-rose-500/10';
      default:
        return 'text-[#A1A5B0] border-white/10 bg-white/5';
    }
  };

  const getSize = () => {
    switch (size) {
      case 'sm':
        return 'text-[9.5px] px-2.5 py-0.5';
      case 'lg':
        return 'text-xs px-4 py-1.5 font-semibold';
      case 'md':
      default:
        return 'text-[11px] px-3 py-1 font-medium';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono uppercase tracking-[0.14em] rounded-full border ${getColors()} ${getSize()} ${className}`}
    >
      <span>Grade</span>
      <strong>{grade}</strong>
    </span>
  );
};

