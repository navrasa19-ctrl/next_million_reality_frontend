'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { ShieldAlert } from 'lucide-react';

interface BuilderDetailClientProps {
  builderName: string;
}

export const BuilderDetailClient: React.FC<BuilderDetailClientProps> = ({ builderName }) => {
  const { openRightOfReply } = useApp();

  return (
    <button
      onClick={() => openRightOfReply(builderName)}
      className="inline-flex items-center gap-1.5 text-xs text-[var(--bright)] underline hover:opacity-80 pt-1"
    >
      <ShieldAlert className="w-3.5 h-3.5" />
      <span>File Right of Reply / Correction</span>
    </button>
  );
};

