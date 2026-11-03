'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { ScoreRing } from '../common/ScoreRing';
import { GradeBadge } from '../common/GradeBadge';
import { SixLayerBreakdown } from '../common/SixLayerBreakdown';
import { DisclaimerNotice } from '../common/DisclaimerNotice';
import { X, ArrowUpRight, ShieldCheck, AlertTriangle, Building2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const ProjectQuickViewModal: React.FC = () => {
  const { quickViewProjectId, closeQuickView, openRequestModal } = useApp();

  if (!quickViewProjectId) return null;

  const project = PROJECTS.find((p) => p.id === quickViewProjectId);
  if (!project) return null;

  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickViewTitle"
    >
      <div className="relative w-full max-w-3xl bg-[var(--card)] border border-[var(--line)] rounded-lg shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--muted)] hover:text-[var(--bright)] bg-[var(--soft)] hover:bg-[var(--line)] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-6 border-b border-[var(--line)]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
                {project.marketName}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded border border-[var(--line)] text-[var(--muted)] bg-[var(--soft)]">
                {project.status}
              </span>
            </div>
            <h2 id="quickViewTitle" className="font-serif text-3xl font-bold text-[var(--ink)]">
              {project.name}
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[var(--bright)]" />
              <span>Developed by</span>
              <Link
                href={`/builders/${project.builderId}`}
                onClick={closeQuickView}
                className="text-[var(--bright)] underline underline-offset-2 font-medium hover:opacity-90"
              >
                {project.builderName}
              </Link>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <ScoreRing score={project.score} size="md" />
            <div className="text-left">
              <GradeBadge grade={project.grade} size="md" />
              <span className="block text-[11px] text-[var(--muted)] mt-1 font-mono">
                Benchmark: {formatPrice(project.pricePerSqFt)}/sq ft
              </span>
            </div>
          </div>
        </div>

        {/* Snapshot Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
          <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)]">
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Price Benchmark</span>
            <strong className="text-sm font-serif text-[var(--bright)]">{formatPrice(project.pricePerSqFt)}/sq ft</strong>
          </div>
          <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)]">
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Budget Band</span>
            <strong className="text-sm font-serif text-[var(--ink)]">{project.budgetBand}</strong>
          </div>
          <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)]">
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Configurations</span>
            <strong className="text-sm font-serif text-[var(--ink)]">{project.unitTypes}</strong>
          </div>
          <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)]">
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Target Possession</span>
            <strong className="text-sm font-serif text-[var(--ink)]">{project.possession}</strong>
          </div>
        </div>

        {/* Project Summary */}
        <div className="space-y-2 mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--bright)]">
            Overview & Description
          </h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* 6-Layer Score Breakdown */}
        <div className="space-y-3 mb-6 p-4 rounded border border-[var(--line)] bg-[var(--card)]">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--bright)]">
              Six-Layer Due Diligence Breakdown
            </h3>
            <Link href="/score" onClick={closeQuickView} className="text-[11px] text-[var(--bright)] underline">
              View Scoring Engine
            </Link>
          </div>
          <SixLayerBreakdown layerScores={project.layerScores} variant="bars" />
        </div>

        {/* Appreciation Scenarios */}
        <div className="space-y-3 mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--bright)]">
            Annual Projected Appreciation Scenarios
          </h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)]">
              <span className="text-[10px] text-[var(--muted)] block uppercase">Conservative</span>
              <strong className="text-base font-serif text-amber-400">{project.scenarios.conservative}% / yr</strong>
            </div>
            <div className="p-3 rounded border border-[var(--bright)] bg-[var(--bright)]/10">
              <span className="text-[10px] text-[var(--bright)] block uppercase font-semibold">Base Case</span>
              <strong className="text-base font-serif text-[var(--bright)]">{project.scenarios.base}% / yr</strong>
            </div>
            <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)]">
              <span className="text-[10px] text-[var(--muted)] block uppercase">Optimistic</span>
              <strong className="text-base font-serif text-emerald-400">{project.scenarios.optimistic}% / yr</strong>
            </div>
          </div>
          <p className="text-[11px] text-[var(--muted)] italic">
            Assumptions: {project.assumptions}
          </p>
          <DisclaimerNotice compact />
        </div>

        {/* Risk Flags */}
        <div className="space-y-2.5 mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Key Risk Flags to Scrutinize</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-[var(--muted)]">
            {project.riskFlags.map((risk, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">•</span>
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Evidence Checklist */}
        <div className="space-y-2.5 mb-6 p-4 rounded border border-emerald-500/30 bg-emerald-950/20">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Evidence Checklist</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-emerald-200/80">
            {project.evidenceChecklist.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RERA and Data Sources */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[var(--muted)] pt-4 border-t border-[var(--line)]">
          <span>
            RERA Registration: <strong className="text-[var(--ink)] font-mono">{project.reraNumber}</strong>
          </span>
          <div className="flex items-center gap-2">
            <Link
              href={`/listings/${project.slug}`}
              onClick={closeQuickView}
              className="hover:text-[var(--bright)] underline flex items-center gap-1"
            >
              <span>Full Page Dossier</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              closeQuickView();
              openRequestModal(project.name);
            }}
            className="gold-btn flex-1 py-3 rounded text-xs font-semibold flex items-center justify-center gap-2"
          >
            <span>Request Full Builder Report Card for {project.name}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

