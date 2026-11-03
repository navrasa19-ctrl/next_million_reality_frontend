import React from 'react';
import Link from 'next/link';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="hover:text-[var(--bright)] flex items-center gap-1.5 text-xs text-[var(--muted)]">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4" />
          <span>Mandatory Regulatory Notice</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Legal & Investment Disclaimer
        </h1>
        <p className="text-xs text-[var(--muted)]">
          Section 5.4 Standard Disclaimer · Approved Legal Text
        </p>
      </div>

      <div className="card-panel p-8 sm:p-10 rounded-lg space-y-6 text-xs sm:text-sm text-[var(--muted)] leading-relaxed border border-[var(--line)]">
        <div className="p-4 rounded border border-amber-500/40 bg-amber-500/10 text-amber-200 text-xs sm:text-sm font-serif italic leading-relaxed">
          &ldquo;All appreciation figures are projections based on stated assumptions. They are estimates, not guarantees, and not investment advice. Users should verify every detail independently before investing.&rdquo;
        </div>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">1. Not Certified Investment Advice</h2>
          <p>
            The scores, valuations, benchmarks, and annual growth ranges displayed on NextMillion Realty are computed from public documents (such as Haryana RERA filings and sub-registrar conveyance deeds) and mathematical modeling. They do not constitute financial, legal, tax, or investment advice under SEBI regulations or RERA mandates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">2. No Guarantee of Performance</h2>
          <p>
            Past performance of a developer, micro-market corridor, or historical capital appreciation does not guarantee future results. Real estate values are subject to market cycles, government policy shifts, interest rates, environmental approvals, and execution risks.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">3. Obligation of Independent Due Diligence</h2>
          <p>
            Prospective buyers and investors must engage independent legal counsel to conduct title searches and inspect physical site conditions before executing binding purchase agreements or remitting earnest deposits.
          </p>
        </section>
      </div>
    </div>
  );
}

