import Link from 'next/link';
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const MarketDetailClient: React.FC = () => {
  return (
    <Link
      href="/#request"
      className="gold-btn px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 shadow-sm"
    >
      <span>Request Report</span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </Link>
  );
};

