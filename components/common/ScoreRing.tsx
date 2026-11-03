import React from 'react';

interface ScoreRingProps {
  score: number | string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  sublabel?: string;
}

export const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  size = 'md',
  className = '',
  sublabel = '/ 100'
}) => {
  const numericScore = typeof score === 'number' ? score : parseInt(score, 10) || 0;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (numericScore / 100) * circumference;

  const sizeClasses = {
    sm: 'w-16 h-16 text-lg',
    md: 'w-24 h-24 text-2xl',
    lg: 'w-32 h-32 text-4xl'
  };

  return (
    <div className={`relative flex items-center justify-center flex-none ${sizeClasses[size]} ${className}`}>
      <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
        {/* Background Track */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="currentColor"
          strokeWidth="6"
          className="text-[#2f2411]/60 fill-none"
        />
        {/* Progress Arc */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="url(#scoreGradient)"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out fill-none"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbe7a6" />
            <stop offset="50%" stopColor="#d9a94f" />
            <stop offset="100%" stopColor="#8a5f14" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center select-none text-center">
        <span className="font-serif font-bold text-[var(--bright)] leading-none">
          {score}
        </span>
        {sublabel && (
          <span className="text-[9px] font-sans text-[var(--muted)] mt-0.5 tracking-tight">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};

