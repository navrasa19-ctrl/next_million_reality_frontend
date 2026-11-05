'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error securely
    console.error('Unhandled runtime error caught by boundary:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="card-panel max-w-lg w-full p-8 text-center border border-[var(--line)] space-y-5">
        <div className="eyebrow" style={{ color: 'var(--gold)' }}>System Notice</div>
        <h1 className="font-serif text-3xl font-bold text-[var(--ink)]">
          Something went wrong
        </h1>
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          An unexpected issue occurred while rendering this research page. You can try refreshing the view or return to the main listings.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button onClick={() => reset()} className="btn gold">
            Try again
          </button>
          <Link href="/" className="btn outline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

