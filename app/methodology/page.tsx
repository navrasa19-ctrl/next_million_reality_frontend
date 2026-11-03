import React from 'react';
import { Layers, Database } from 'lucide-react';

export default function MethodologyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <Layers className="w-4 h-4" />
          <span>Research Governance · Version 1.0 (Oct 2026)</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          The NextMillion Methodology
        </h1>
        <p className="text-sm text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
          How we ingest, verify, weight, and compute scores and appreciation scenarios for the Gurgaon real estate market.
        </p>
      </div>

      {/* 1. Core Principles */}
      <section className="card-panel p-6 sm:p-8 rounded-lg space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          1. Foundational Tenets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]/50 space-y-2">
            <strong className="text-[var(--bright)] block font-serif text-base">Mathematical Determinism</strong>
            <p className="text-[var(--muted)] leading-relaxed">
              Identical input evidence items under the same published weighting version will always yield the exact same score. There is no manual rank adjustment slider.
            </p>
          </div>
          <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]/50 space-y-2">
            <strong className="text-[var(--bright)] block font-serif text-base">Immutable Audit Logging</strong>
            <p className="text-[var(--muted)] leading-relaxed">
              Every data entry, score adjustment, or Right of Reply correction is timestamped with the analyst ID, source citation, and pre/post values.
            </p>
          </div>
          <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]/50 space-y-2">
            <strong className="text-[var(--bright)] block font-serif text-base">Two-Analyst Verification</strong>
            <p className="text-[var(--muted)] leading-relaxed">
              No project dossier or developer profile is published without sign-off from both a primary research analyst and a senior compliance editor.
            </p>
          </div>
        </div>
      </section>

      {/* 2. The 6-Layer Weighting Formula */}
      <section className="card-panel p-6 sm:p-8 rounded-lg space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          2. The Six-Layer Score Formulation
        </h2>
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          Each layer is scored from 0 to 100 based on verified primary evidence items. The overall score represents the weighted aggregate:
        </p>
        <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)] font-mono text-xs text-[var(--bright)] text-center">
          NextMillion Score = Σ ( Layer_i × W_i ) where Σ W_i = 100%
        </div>

        <div className="space-y-3 pt-2 text-xs">
          <div className="flex justify-between items-center py-2 border-b border-[var(--line)]">
            <span className="font-semibold text-[var(--ink)]">Layer 1: Builder Track Record (16.67%)</span>
            <span className="text-[var(--muted)]">Velocity, past delay frequency &gt;6mo, escrow ratio</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--line)]">
            <span className="font-semibold text-[var(--ink)]">Layer 2: Price Benchmark (16.67%)</span>
            <span className="text-[var(--muted)]">Sub-registrar registered sale deeds, loading ratio</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--line)]">
            <span className="font-semibold text-[var(--ink)]">Layer 3: RERA & Compliance (16.67%)</span>
            <span className="text-[var(--muted)]">Escrow account fidelity, quarterly progress disclosures, litigation</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--line)]">
            <span className="font-semibold text-[var(--ink)]">Layer 4: Market Fundamentals (16.67%)</span>
            <span className="text-[var(--muted)]">Inventory absorption, arterial connectivity, civic drainage</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--line)]">
            <span className="font-semibold text-[var(--ink)]">Layer 5: Investment Outlook (16.67%)</span>
            <span className="text-[var(--muted)]">Empirical scenario ranges, rental yields, secondary liquidity</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--line)]">
            <span className="font-semibold text-[var(--ink)]">Layer 6: Digital Transparency (16.67%)</span>
            <span className="text-[var(--muted)]">Public sanctioned drawings, milestone transparency, grievance speed</span>
          </div>
        </div>
      </section>

      {/* 3. Approved Primary Data Feeds */}
      <section className="card-panel p-6 sm:p-8 rounded-lg space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          3. Approved Primary Data Sources
        </h2>
        <ul className="space-y-3 text-xs text-[var(--muted)]">
          <li className="flex items-start gap-2.5">
            <Database className="w-4 h-4 text-[var(--bright)] flex-none mt-0.5" />
            <div>
              <strong className="text-[var(--ink)] block">Haryana Real Estate Regulatory Authority (HRERA)</strong>
              <span>Public filings for registration certificates, quarterly expenditure disclosures, and complaints.</span>
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <Database className="w-4 h-4 text-[var(--bright)] flex-none mt-0.5" />
            <div>
              <strong className="text-[var(--ink)] block">Tehsil & Sub-Registrar Conveyance Registers</strong>
              <span>Lawful Index-II deed registers recording actual transacted prices per square foot.</span>
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <Database className="w-4 h-4 text-[var(--bright)] flex-none mt-0.5" />
            <div>
              <strong className="text-[var(--ink)] block">Civil Court & National Green Tribunal (NGT) Dockets</strong>
              <span>Appellate orders regarding environmental buffer zones, title disputes, and contractor claims.</span>
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <Database className="w-4 h-4 text-[var(--bright)] flex-none mt-0.5" />
            <div>
              <strong className="text-[var(--ink)] block">NextMillion Field & Drone Audits</strong>
              <span>Quarterly on-ground photographic inspection measuring concrete slab completion against schedule.</span>
            </div>
          </li>
        </ul>
      </section>

      {/* 4. Freshness Windows */}
      <section className="card-panel p-6 sm:p-8 rounded-lg space-y-3 bg-[var(--soft)]/50">
        <h2 className="font-serif text-xl font-bold text-[var(--ink)]">
          4. Freshness Windows & Stale Data Policy
        </h2>
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          Every price benchmark and score parameter carries an &ldquo;as of&rdquo; date. Pricing Pulse data older than 90 days is explicitly flagged with a &ldquo;Stale&rdquo; indicator. Under no circumstances does the engine invent or extrapolate unverified numbers.
        </p>
      </section>
    </div>
  );
}
