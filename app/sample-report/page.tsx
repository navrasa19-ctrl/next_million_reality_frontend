'use client';

import React, { useState } from 'react';
import { ScoreRing } from '@/components/common/ScoreRing';
import { GradeBadge } from '@/components/common/GradeBadge';
import { SixLayerBreakdown } from '@/components/common/SixLayerBreakdown';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { BrandLogo } from '@/components/layout/BrandLogo';
import {
  FileText,
  Download,
  ShieldCheck,
  Lock,
  ArrowRight,
  Building2
} from 'lucide-react';

export default function SampleReportPage() {
  const [activeTier, setActiveTier] = useState<'lite' | 'full'>('full');
  const [downloadEmail, setDownloadEmail] = useState('');
  const [isDownloaded, setIsDownloaded] = useState(false);

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDownloaded(true);
    // Simulate downloading PDF by creating a lightweight mock download
    setTimeout(() => {
      alert('Sample Builder Report Card PDF download simulated successfully!');
    }, 400);
  };

  const sampleLayers = {
    builder: 88,
    price: 82,
    rera: 89,
    market: 85,
    investment: 78,
    digital: 82
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <FileText className="w-4 h-4" />
          <span>Verifiable Research Artifact</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Inside a Builder Report Card
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Review an authentic, fully sourced Builder Report Card. Contrast the free Report Lite summary against the institutional Full Report dossier.
        </p>

        {/* Tier Toggle Switch */}
        <div className="inline-flex p-1 rounded-lg border border-[var(--line)] bg-[var(--card)] mt-4">
          <button
            onClick={() => setActiveTier('lite')}
            className={`px-5 py-2 rounded text-xs font-semibold transition-all ${activeTier === 'lite'
              ? 'bg-[var(--bright)] text-black shadow-sm'
              : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
          >
            Report Lite (Free)
          </button>
          <button
            onClick={() => setActiveTier('full')}
            className={`px-5 py-2 rounded text-xs font-semibold transition-all ${activeTier === 'full'
              ? 'bg-[var(--bright)] text-black shadow-sm'
              : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
          >
            Full Report (₹1,999)
          </button>
        </div>
      </div>

      {/* Main Sample Dossier Preview Paper */}
      <div className="max-w-4xl mx-auto card-panel rounded-lg shadow-2xl border border-[var(--line)] overflow-hidden bg-[var(--card)]">
        {/* Dossier Header Strip */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#1c160a] to-[#0c0a06] border-b border-[var(--line)] text-[#f6e7bf]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-start gap-4">
              <BrandLogo size="md" variant="mark" href="" className="hidden sm:inline-flex mt-1" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border border-[#d9a94f]/40 bg-[#d9a94f]/10 text-[#f0cf7a]">
                    {activeTier === 'lite' ? 'REPORT LITE DOSSIER' : 'FULL AUDIT DOSSIER'}
                  </span>
                  <span className="text-[10px] text-[#b8a882] font-mono">
                    REF: NMR-2026-SAMPLE-01
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-white mt-1">
                  Meadowline Residences
                </h2>
                <p className="text-xs text-[#b8a882] flex items-center gap-1.5 mt-0.5">
                  <Building2 className="w-3.5 h-3.5 text-[#f0cf7a]" />
                  <span>Cedarstone Developers · Golf Course Extension, Sector 63, Gurgaon</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ScoreRing score={84} size="md" />
              <div>
                <GradeBadge grade="A" size="sm" />
                <span className="block text-[11px] text-[#b8a882] font-mono mt-1">
                  Asking: ₹18,200/sq ft
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dossier Content Body */}
        <div className="p-6 sm:p-10 space-y-8 text-xs">
          {/* Executive Overview */}
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-bold text-[var(--ink)]">
              1. Executive Summary & Audit Conclusion
            </h3>
            <p className="text-[var(--muted)] leading-relaxed">
              Meadowline Residences scores in the 84th percentile of Gurgaon developments. Low-density ready gated community on 18 acres with full Occupation Certificate granted in March 2025. Escrow account retention verified at 74%, zero civil litigation pending before Haryana RERA, and conveyance deeds actively being registered.
            </p>
          </div>

          {/* 6 Layers Breakdown */}
          <div className="space-y-4 p-5 rounded border border-[var(--line)] bg-[var(--soft)]/40">
            <h3 className="font-serif text-lg font-bold text-[var(--ink)]">
              2. Six-Layer Due Diligence Audit Scores
            </h3>
            <SixLayerBreakdown layerScores={sampleLayers} variant="bars" />
          </div>

          {/* Appreciation Scenarios */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-[var(--ink)]">
              3. Appreciation Projections (5-Year Holding Period)
            </h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded border border-[var(--line)] bg-[var(--soft)]">
                <span className="text-[10px] text-[var(--muted)] uppercase block">Conservative</span>
                <strong className="text-lg font-serif text-amber-400">3.0% / yr</strong>
                <span className="text-[10px] text-[var(--muted)] block">Bearish absorption</span>
              </div>
              <div className="p-3.5 rounded border-2 border-[var(--bright)] bg-[var(--bright)]/10">
                <span className="text-[10px] text-[var(--bright)] uppercase font-bold block">Base Case</span>
                <strong className="text-lg font-serif text-[var(--bright)]">6.0% / yr</strong>
                <span className="text-[10px] text-[var(--ink)] block">Model projection</span>
              </div>
              <div className="p-3.5 rounded border border-[var(--line)] bg-[var(--soft)]">
                <span className="text-[10px] text-[var(--muted)] uppercase block">Optimistic</span>
                <strong className="text-lg font-serif text-emerald-400">8.5% / yr</strong>
                <span className="text-[10px] text-[var(--muted)] block">Corridor expansion</span>
              </div>
            </div>
            <DisclaimerNotice compact />
          </div>

          {/* FULL REPORT EXCLUSIVES SECTION */}
          {activeTier === 'full' ? (
            <div className="space-y-6 pt-4 border-t border-[var(--line)]">
              {/* Full Evidence Ledger */}
              <div className="space-y-3 p-5 rounded border border-emerald-500/30 bg-emerald-950/10">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Full Report Exclusive: Primary Evidence Ledger</span>
                </div>
                <table className="w-full text-left text-[11px] border-collapse">
                  <thead>
                    <tr className="border-b border-emerald-500/20 text-emerald-400 uppercase text-[9px] font-mono">
                      <th className="py-2">Evidence Item</th>
                      <th className="py-2">Filing / Document ID</th>
                      <th className="py-2">Verified Date</th>
                      <th className="py-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-500/10 text-emerald-100/90 font-mono">
                    <tr>
                      <td className="py-2">Occupation Certificate (OC)</td>
                      <td>GMDA/STP/OC/2025/1104</td>
                      <td>14 Mar 2025</td>
                      <td className="text-right text-emerald-400">✓ Certified</td>
                    </tr>
                    <tr>
                      <td className="py-2">RERA Escrow Account Audit</td>
                      <td>HDFC-ESCROW-0024982</td>
                      <td>10 Oct 2026</td>
                      <td className="text-right text-emerald-400">✓ Audited</td>
                    </tr>
                    <tr>
                      <td className="py-2">Sub-Registrar Registered Deeds</td>
                      <td>Index-II Registered Deeds (42 Sales)</td>
                      <td>18 Oct 2026</td>
                      <td className="text-right text-emerald-400">✓ Matched</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Sub-Registrar Benchmark vs Asking Breakdown */}
              <div className="p-5 rounded border border-[var(--line)] bg-[var(--soft)]/50 space-y-2">
                <h4 className="font-serif font-bold text-sm text-[var(--ink)]">
                  Carpet vs. Super Area Loading Analysis
                </h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  Advertised super area loading is calculated at <strong>24.2%</strong> (substantially lower than the Gurgaon sector average of 34%). Net transacted carpet price stands at ₹24,010/sq ft. All-inclusive additional charges (club, parking, electricity meter) total ₹1,420/sq ft.
                </p>
              </div>
            </div>
          ) : (
            /* Lite Report Gated Teaser */
            <div className="p-6 rounded border border-dashed border-[var(--line)] bg-[var(--soft)]/30 text-center space-y-3">
              <Lock className="w-6 h-6 text-[var(--bright)] mx-auto" />
              <h4 className="font-serif font-bold text-base text-[var(--ink)]">
                Detailed Evidence Ledger Gated in Report Lite
              </h4>
              <p className="text-xs text-[var(--muted)] max-w-md mx-auto">
                Sub-registrar registered conveyance deeds, designated escrow bank statements, and carpet area loading audits are included in the Full Report dossier.
              </p>
              <button
                onClick={() => setActiveTier('full')}
                className="gold-btn px-4 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span>Preview Full Report Features</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Download Gate Form */}
        <div className="p-6 sm:p-8 bg-[var(--soft)] border-t border-[var(--line)]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left space-y-1">
              <span className="font-serif font-bold text-base text-[var(--ink)] block">
                Download This Complete Sample PDF
              </span>
              <p className="text-xs text-[var(--muted)]">
                Provide an email to receive the full unredacted sample Builder Report Card PDF.
              </p>
            </div>

            <form onSubmit={handleDownload} className="flex w-full sm:w-auto items-center gap-2">
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                value={downloadEmail}
                onChange={(e) => setDownloadEmail(e.target.value)}
                className="p-2.5 rounded text-xs border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)] w-full sm:w-60"
              />
              <button
                type="submit"
                className="gold-btn py-2.5 px-4 rounded text-xs font-semibold flex items-center gap-1.5 flex-none"
              >
                <Download className="w-4 h-4" />
                <span>{isDownloaded ? 'Downloaded' : 'Download PDF'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
