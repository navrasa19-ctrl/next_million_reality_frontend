'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { ScoreRing } from '../common/ScoreRing';
import { GradeBadge } from '../common/GradeBadge';
import { DisclaimerNotice } from '../common/DisclaimerNotice';
import { Plus, X, Share2, Printer, Check, ArrowUpRight, Scale } from 'lucide-react';

export const ProjectComparator: React.FC = () => {
  const { 
    comparedProjectIds, 
    toggleCompareProject, 
    removeComparedProject, 
    openRequestModal 
  } = useApp();

  const [copied, setCopied] = useState(false);

  const selectedProjects = PROJECTS.filter((p) => comparedProjectIds.includes(p.id));
  const remainingProjects = PROJECTS.filter((p) => !comparedProjectIds.includes(p.id));

  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/tools/compare?projects=${comparedProjectIds.join(',')}`;
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 card-panel p-4 rounded-lg print:hidden">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-[var(--bright)]" />
          <span className="text-xs font-semibold text-[var(--ink)]">
            Comparing {selectedProjects.length} of 4 Projects
          </span>
          <span className="text-[11px] text-[var(--muted)]">
            (Select 2 to 4 to compare metrics)
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Add project dropdown */}
          {selectedProjects.length < 4 && remainingProjects.length > 0 && (
            <div className="flex items-center gap-1.5">
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    toggleCompareProject(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="text-xs p-2 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
              >
                <option value="">+ Add Project to Compare</option>
                {remainingProjects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.marketName})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Share Link */}
          <button
            onClick={handleShare}
            className="p-2 rounded border border-[var(--line)] text-xs text-[var(--muted)] hover:text-[var(--bright)] bg-[var(--bg)] flex items-center gap-1.5 transition-colors"
            title="Copy shareable comparison link"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>

          {/* Print View */}
          <button
            onClick={handlePrint}
            className="p-2 rounded border border-[var(--line)] text-xs text-[var(--muted)] hover:text-[var(--bright)] bg-[var(--bg)] flex items-center gap-1.5 transition-colors"
            title="Print-friendly view"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {selectedProjects.length === 0 ? (
        <div className="card-panel p-12 text-center rounded-lg space-y-4">
          <Scale className="w-12 h-12 text-[var(--muted)] mx-auto opacity-50" />
          <h3 className="font-serif text-xl font-semibold text-[var(--ink)]">
            No Projects Selected for Comparison
          </h3>
          <p className="text-xs text-[var(--muted)] max-w-sm mx-auto">
            Choose at least two projects from the catalog below to inspect layer scores, pricing benchmarks, and risk flags side-by-side.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {PROJECTS.slice(0, 3).map((p) => (
              <button
                key={p.id}
                onClick={() => toggleCompareProject(p.id)}
                className="gold-btn text-xs px-3 py-1.5 rounded flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add {p.name}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Side-by-Side Comparison Matrix */
        <div className="overflow-x-auto card-panel rounded-lg border border-[var(--line)] shadow-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--soft)]/70">
                <th className="p-4 w-44 font-serif text-sm font-bold text-[var(--ink)]">
                  Attributes
                </th>
                {selectedProjects.map((p) => (
                  <th key={p.id} className="p-4 min-w-[240px] border-l border-[var(--line)] align-top relative">
                    <button
                      onClick={() => removeComparedProject(p.id)}
                      className="absolute top-3 right-3 p-1 rounded-full text-[var(--muted)] hover:text-rose-400 bg-[var(--card)] border border-[var(--line)] print:hidden"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="pr-6 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[var(--bright)] tracking-wider">
                        {p.marketName}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-[var(--ink)]">
                        {p.name}
                      </h4>
                      <p className="text-[11px] text-[var(--muted)]">
                        By {p.builderName}
                      </p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {/* Overall Score & Grade */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  NextMillion Score & Grade
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)]">
                    <div className="flex items-center gap-3">
                      <ScoreRing score={p.score} size="sm" />
                      <div>
                        <GradeBadge grade={p.grade} size="sm" />
                        <span className="block text-[10px] text-[var(--muted)] mt-1 font-mono">
                          Score: {p.score}/100
                        </span>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Price Benchmark */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Asking Benchmark
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)]">
                    <span className="font-serif font-bold text-base text-[var(--bright)]">
                      {formatPrice(p.pricePerSqFt)}
                    </span>
                    <span className="text-[11px] text-[var(--muted)]"> / sq ft</span>
                  </td>
                ))}
              </tr>

              {/* Budget Band */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Budget Band
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-medium text-[var(--ink)]">
                    {p.budgetBand}
                  </td>
                ))}
              </tr>

              {/* Status & Possession */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Status & Delivery Target
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)]">
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] border border-[var(--line)] bg-[var(--soft)] text-[var(--ink)] font-semibold mb-1">
                      {p.status}
                    </span>
                    <div className="text-[11px] text-[var(--muted)]">
                      Target: {p.possession}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Appreciation Scenarios */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Projected Growth Range (Annual)
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-amber-400">Low: {p.scenarios.conservative}%</span>
                      <strong className="text-[var(--bright)]">Base: {p.scenarios.base}%</strong>
                      <span className="text-emerald-400">High: {p.scenarios.optimistic}%</span>
                    </div>
                    <div className="w-full bg-[var(--soft)] h-2 rounded-full overflow-hidden border border-[var(--line)]">
                      <div
                        className="bg-gradient-to-r from-amber-400 via-[#d9a94f] to-emerald-400 h-full rounded-full"
                        style={{ width: `${p.scenarios.base * 10}%` }}
                      />
                    </div>
                  </td>
                ))}
              </tr>

              {/* 6 Layers Comparison */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Builder Track Record Layer
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono font-bold text-[var(--bright)]">
                    {p.layerScores.builder}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Price Benchmark Layer
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono font-bold text-[var(--bright)]">
                    {p.layerScores.price}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  RERA Compliance Layer
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono font-bold text-[var(--bright)]">
                    {p.layerScores.rera}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Market Fundamentals Layer
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono font-bold text-[var(--bright)]">
                    {p.layerScores.market}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Investment Outlook Layer
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono font-bold text-[var(--bright)]">
                    {p.layerScores.investment}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Digital Transparency Layer
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono font-bold text-[var(--bright)]">
                    {p.layerScores.digital}%
                  </td>
                ))}
              </tr>

              {/* RERA Number */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  RERA Registration
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] font-mono text-[11px] text-[var(--muted)]">
                    {p.reraNumber}
                  </td>
                ))}
              </tr>

              {/* Key Risk Flags */}
              <tr>
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Key Risk Flags
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)] text-xs text-[var(--muted)] align-top">
                    <ul className="space-y-1 list-disc list-inside">
                      {p.riskFlags.map((risk, idx) => (
                        <li key={idx} className="leading-snug">
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Actions */}
              <tr className="print:hidden">
                <td className="p-4 font-semibold text-[var(--ink)] bg-[var(--soft)]/30">
                  Due Diligence Actions
                </td>
                {selectedProjects.map((p) => (
                  <td key={p.id} className="p-4 border-l border-[var(--line)]">
                    <button
                      onClick={() => openRequestModal(p.name)}
                      className="gold-btn w-full py-2.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <span>Request Report</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <DisclaimerNotice />
    </div>
  );
};

