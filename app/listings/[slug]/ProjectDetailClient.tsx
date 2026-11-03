'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { ArrowUpRight, Scale } from 'lucide-react';

interface ProjectDetailClientProps {
  projectName: string;
  projectId: string;
}

export const ProjectDetailClient: React.FC<ProjectDetailClientProps> = ({ projectName, projectId }) => {
  const { openRequestModal, toggleCompareProject, comparedProjectIds } = useApp();

  const isCompared = comparedProjectIds.includes(projectId);

  return (
    <div className="space-y-2 pt-2">
      <button
        onClick={() => openRequestModal(projectName)}
        className="gold-btn w-full py-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md"
      >
        <span>Request Builder Report Card</span>
        <ArrowUpRight className="w-4 h-4" />
      </button>

      <button
        onClick={() => toggleCompareProject(projectId)}
        className={`w-full py-2.5 rounded border text-xs flex items-center justify-center gap-1.5 transition-colors ${
          isCompared
            ? 'border-[var(--bright)] bg-[var(--bright)]/10 text-[var(--bright)] font-semibold'
            : 'border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--ink)]'
        }`}
      >
        <Scale className="w-3.5 h-3.5" />
        <span>{isCompared ? '✓ Added to Project Comparator' : '+ Compare with Other Projects'}</span>
      </button>
    </div>
  );
};
