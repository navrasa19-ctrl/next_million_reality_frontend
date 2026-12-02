import React, { Suspense } from 'react';
import Loading from '@/app/loading';
import { notFound } from 'next/navigation';
import { BUILDERS } from '@/lib/data/builders';
import { PROJECTS } from '@/lib/data/projects';
import { ScoreRing } from '@/components/common/ScoreRing';
import { GradeBadge } from '@/components/common/GradeBadge';
import { SixLayerBreakdown } from '@/components/common/SixLayerBreakdown';
import Link from 'next/link';
import { 
  ShieldCheck, 
  CheckCircle2, 
  ArrowUpRight
} from 'lucide-react';
import { BuilderDetailClient } from './BuilderDetailClient';

interface BuilderPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BUILDERS.map((b) => ({
    slug: b.slug,
  }));
}

export default function BuilderDetailPage({ params }: BuilderPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <BuilderDetail params={params} />
    </Suspense>
  );
}

async function BuilderDetail({ params }: BuilderPageProps) {
  const { slug } = await params;
  const builder = BUILDERS.find((b) => b.slug === slug);

  if (!builder) {
    notFound();
  }

  const builderProjects = PROJECTS.filter((p) => p.builderId === builder.id);

  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[var(--bright)]">Home</Link>
        <span>/</span>
        <Link href="/builders" className="hover:text-[var(--bright)]">Builders</Link>
        <span>/</span>
        <span className="text-[var(--ink)] font-semibold">{builder.name}</span>
      </nav>

      {/* Main Dossier Header */}
      <div className="card-panel p-6 sm:p-10 rounded-lg shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-[var(--line)]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-[var(--bright)]/10 text-[var(--bright)] border border-[var(--bright)]/30">
                Verified Builder Profile
              </span>
              <span className="text-[10px] font-mono text-[var(--muted)]">
                Est. {builder.established} · HQ: {builder.headquarters}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
              {builder.name}
            </h1>

            <p className="text-xs text-[var(--muted)] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>RERA Promotor Registration:</span>
              <strong className="text-[var(--ink)] font-mono">{builder.reraRegistration}</strong>
              <span className="text-[10px] text-[var(--muted)]">(Updated: {builder.lastUpdated})</span>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <ScoreRing score={builder.score} size="lg" />
            <div className="space-y-1.5">
              <GradeBadge grade={builder.grade} size="lg" />
              <div className="text-xs text-[var(--muted)] font-mono">
                Trend since audit: <span className="text-emerald-400 font-bold">{builder.trend}</span>
              </div>
              <BuilderDetailClient builderName={builder.name} />
            </div>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--bright)]">
            Executive Summary & Delivery Profile
          </h3>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-4xl">
            {builder.description}
          </p>
          {builder.correctionNotes && (
            <div className="mt-3 p-3 rounded border border-[var(--line)] bg-[var(--soft)]/60 text-xs text-emerald-400/90 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 flex-none mt-0.5 text-emerald-400" />
              <span>{builder.correctionNotes}</span>
            </div>
          )}
        </div>

        {/* Delivery Track Record Matrix */}
        <div className="pt-4 border-t border-[var(--line)]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--bright)] mb-4">
            Audited Delivery Record (Source: Haryana RERA & GMDA Disclosures)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]">
              <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Delivered On Time</span>
              <strong className="text-2xl font-serif text-emerald-400 font-bold">{builder.deliveryRecord.delivered}</strong>
              <span className="text-[10px] text-[var(--muted)] block mt-0.5">Projects Certified</span>
            </div>
            <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]">
              <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Historical Delays (&gt;6mo)</span>
              <strong className="text-2xl font-serif text-amber-400 font-bold">{builder.deliveryRecord.delayed}</strong>
              <span className="text-[10px] text-[var(--muted)] block mt-0.5">Phase Transitions</span>
            </div>
            <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]">
              <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Currently Ongoing</span>
              <strong className="text-2xl font-serif text-[var(--bright)] font-bold">{builder.deliveryRecord.ongoing}</strong>
              <span className="text-[10px] text-[var(--muted)] block mt-0.5">Active Construction</span>
            </div>
            <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]">
              <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Total Footprint</span>
              <strong className="text-2xl font-serif text-[var(--ink)] font-bold">{builder.deliveryRecord.totalSqFt}</strong>
              <span className="text-[10px] text-[var(--muted)] block mt-0.5">Developed & Planned</span>
            </div>
          </div>
        </div>
      </div>

      {/* Six Layer Score Breakdown */}
      <div className="card-panel p-6 sm:p-8 rounded-lg space-y-6">
        <div className="flex justify-between items-center border-b border-[var(--line)] pb-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
              Objective Rating
            </span>
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
              Six-Layer Due Diligence Audit
            </h2>
          </div>
          <Link href="/#score" className="text-xs text-[var(--bright)] underline">
            Scoring Engine Methodology →
          </Link>
        </div>

        <SixLayerBreakdown layerScores={builder.layerScores} variant="grid" />
      </div>

      {/* Projects Monitored by NextMillion */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
            Active Monitored Developments by {builder.name}
          </h2>
          <span className="text-xs text-[var(--muted)]">
            {builderProjects.length} project(s) in active index
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {builderProjects.map((project) => (
            <div key={project.id} className="card-panel p-6 rounded-lg space-y-4 hover:border-[var(--bright)] transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--bright)]">{project.marketName}</span>
                  <h3 className="font-serif text-2xl font-bold text-[var(--ink)] mt-1">{project.name}</h3>
                  <span className="text-xs text-[var(--muted)]">{project.unitTypes} · {project.budgetBand}</span>
                </div>
                <ScoreRing score={project.score} size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-3 py-2 border-y border-[var(--line)] text-xs">
                <div>
                  <span className="text-[10px] text-[var(--muted)] block">Asking Benchmark</span>
                  <strong className="text-sm font-serif text-[var(--bright)]">{formatPrice(project.pricePerSqFt)}/sq ft</strong>
                </div>
                <div>
                  <span className="text-[10px] text-[var(--muted)] block">Target Possession</span>
                  <strong className="text-sm font-serif text-[var(--ink)]">{project.possession}</strong>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-emerald-400 font-mono text-[11px]">
                  Base Growth: {project.scenarios.base}%/yr
                </span>
                <Link
                  href={`/listings/${project.slug}`}
                  className="gold-btn px-4 py-2 rounded text-xs font-semibold flex items-center gap-1"
                >
                  <span>Project Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
