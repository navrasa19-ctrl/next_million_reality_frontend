'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { ArrowUpRight } from 'lucide-react';

interface MarketDetailClientProps {
  projectName: string;
}

export const MarketDetailClient: React.FC<MarketDetailClientProps> = ({ projectName }) => {
  const { openRequestModal } = useApp();

  return (
    <button
      onClick={() => openRequestModal(projectName)}
      className="gold-btn px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 shadow-sm"
    >
      <span>Request Report</span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </button>
  );
};

