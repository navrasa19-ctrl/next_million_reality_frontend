import React from 'react';
import { Info } from 'lucide-react';

interface DisclaimerNoticeProps {
  className?: string;
  compact?: boolean;
}

export const DisclaimerNotice: React.FC<DisclaimerNoticeProps> = ({ className = '', compact = false }) => {
  if (compact) {
    return (
      <p className={`text-[10px] text-[var(--muted)] flex items-start gap-1.5 leading-relaxed ${className}`}>
        <Info className="w-3.5 h-3.5 text-[var(--bright)] flex-none mt-0.5" />
        <span>
          Projections are mathematical scenarios based on stated assumptions, not guarantees or investment advice. Verify all terms independently.
        </span>
      </p>
    );
  }

  return (
    <div className={`p-3.5 rounded border border-[var(--line)] bg-[var(--soft)]/70 text-xs text-[var(--muted)] flex items-start gap-2.5 ${className}`}>
      <Info className="w-4 h-4 text-[var(--bright)] flex-none mt-0.5" />
      <div className="space-y-1">
        <p className="font-semibold text-[var(--ink)]">
          Standard Investment Disclaimer
        </p>
        <p className="leading-relaxed text-[11px]">
          All appreciation figures and annual returns are hypothetical projections based on stated assumptions and registered historical benchmarks. They are estimates, not guarantees, and do not constitute registered investment advice. Users should independently review all RERA filings and financial obligations.
        </p>
      </div>
    </div>
  );
};

