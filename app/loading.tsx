import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-[var(--gold)] border-t-transparent animate-spin" />
      <span className="text-[11px] uppercase tracking-widest text-[var(--muted)] font-mono">
        Loading NextMillion Research...
      </span>
    </div>
  );
}

