'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { Check, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  const { openRequestModal } = useApp();

  return (
    <div className="wrap py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          <span>Transparent Pricing</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Simple, Fair Intelligence Tiers
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Your first Builder Report Card is 100% free with verified WhatsApp signup. Upgrade whenever you need primary sub-registrar deed evidence and full legal ledgers.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {/* Tier 1: Report Lite */}
        <div className="card-panel p-8 rounded-lg flex flex-col justify-between border border-[var(--line)] space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
              First Report Free
            </span>
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
              Report Lite
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-4xl font-bold text-[var(--bright)]">₹0</span>
              <span className="text-xs text-[var(--muted)]">/ 1st verified report</span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Essential due diligence summary for prospective homebuyers wanting an unbiased reality check on a Gurgaon project.
            </p>

            <ul className="space-y-2.5 text-xs text-[var(--ink)] pt-4 border-t border-[var(--line)]">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>NextMillion Score (0–100) & Grade</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>6-Layer Due Diligence Summary</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>3-Tier Annual Appreciation Scenarios</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Summary Risk Flags & Open Questions</span>
              </li>
              <li className="flex items-center gap-2 text-[var(--muted)] line-through">
                <span>Sub-Registrar Registered Sale Deeds Ledger</span>
              </li>
              <li className="flex items-center gap-2 text-[var(--muted)] line-through">
                <span>Dedicated Nodal Escrow Audit Statements</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => openRequestModal()}
            className="w-full py-3 rounded text-xs font-semibold border border-[var(--bright)] text-[var(--bright)] hover:bg-[var(--bright)] hover:text-black transition-colors text-center"
          >
            Claim Free Report Lite ↗
          </button>
        </div>

        {/* Tier 2: Full Report (Featured) */}
        <div className="card-panel p-8 rounded-lg flex flex-col justify-between border-2 border-[var(--bright)] bg-[var(--card)] space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[var(--bright)] text-black font-bold text-[9px] px-3 py-1 rounded-bl uppercase tracking-wider">
            Most Popular
          </div>

          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--bright)] font-bold block">
              Full Due Diligence
            </span>
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
              Full Builder Report Card
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-4xl font-bold text-[var(--bright)]">₹1,999</span>
              <span className="text-xs text-[var(--muted)]">/ project dossier</span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Institutional-grade unredacted investigation. Includes primary evidence documents, escrow audits, and legal registries.
            </p>

            <ul className="space-y-2.5 text-xs text-[var(--ink)] pt-4 border-t border-[var(--bright)]/30">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Everything in Report Lite</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Primary Evidence Document IDs & Filing Dates</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Certified Sub-Registrar Registered Deeds Ledger</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Carpet vs. Super Area Loading Analysis</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Dedicated Bank Escrow Verification (70% Rule)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Downloadable Archival PDF + Direct Analyst Call Note</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => openRequestModal()}
            className="gold-btn w-full py-3.5 rounded text-xs font-semibold flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Request Full Dossier (₹1,999)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tier 3: Investor Bundle */}
        <div className="card-panel p-8 rounded-lg flex flex-col justify-between border border-[var(--line)] space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--bright)] font-bold block">
              Multi-Asset Evaluation
            </span>
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
              Investor Portfolio Pass
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-4xl font-bold text-[var(--bright)]">₹7,499</span>
              <span className="text-xs text-[var(--muted)]">/ 5 full dossiers</span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Designed for HNIs, NRI buyers, and wealth advisors evaluating multiple competing projects across Gurgaon corridors.
            </p>

            <ul className="space-y-2.5 text-xs text-[var(--ink)] pt-4 border-t border-[var(--line)]">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>5 Full Builder Report Cards (Save 25%)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Side-by-Side Portfolio Comparison Matrix</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Priority 24-Hour Expedited Turnaround</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>Annual Micro-Market Quarterly Research Access</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 flex-none" />
                <span>GST Invoicing for Corporate / Trust Entities</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => openRequestModal()}
            className="w-full py-3 rounded text-xs font-semibold border border-[var(--line)] text-[var(--ink)] hover:border-[var(--bright)] hover:text-[var(--bright)] transition-colors text-center"
          >
            Enquire for Investor Pass ↗
          </button>
        </div>
      </div>

      {/* Payment Assurance */}
      <div className="card-panel p-6 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--muted)] bg-[var(--soft)]/50">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-400 flex-none" />
          <span>
            Integrated with Razorpay. Secure server-side webhook validation. Cards, UPI, Net Banking supported. Card data is never stored on our servers.
          </span>
        </div>
        <Link href="/sample-report" className="text-[var(--bright)] underline flex-none">
          View sample report before paying →
        </Link>
      </div>
    </div>
  );
}
