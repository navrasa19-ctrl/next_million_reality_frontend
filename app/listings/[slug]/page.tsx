import React, { Suspense } from 'react';
import Loading from '@/app/loading';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/lib/data/projects';
import { BUILDERS } from '@/lib/data/builders';
import { ScoreRing } from '@/components/common/ScoreRing';
import { GradeBadge } from '@/components/common/GradeBadge';
import { SixLayerBreakdown } from '@/components/common/SixLayerBreakdown';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import Link from 'next/link';
import { 
  Building2, 
  ShieldCheck, 
  AlertTriangle
} from 'lucide-react';
import { ProjectDetailClient } from './ProjectDetailClient';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const slugs = PROJECTS.map((p) => ({
    slug: p.slug,
  }));
  slugs.push({ slug: 'the-terraces-sector-54' });
  return slugs;
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug || (slug === 'the-terraces-sector-54' && p.slug === 'the-terraces'));

  if (!project) {
    notFound();
  }

  const builder = BUILDERS.find((b) => b.id === project.builderId);
  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id && (p.marketSlug === project.marketSlug || p.grade === project.grade)).slice(0, 2);

  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[var(--bright)]">Home</Link>
        <span>/</span>
        <Link href="/listings" className="hover:text-[var(--bright)]">Listings</Link>
        <span>/</span>
        <span className="text-[var(--ink)] font-semibold">{project.name}</span>
      </nav>

      {/* Main Header Dossier Card */}
      <div className="card-panel p-6 sm:p-10 rounded-lg shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-[var(--bright)]/10 text-[var(--bright)] border border-[var(--bright)]/30">
                {project.marketName}
              </span>
              <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded border border-[var(--line)] bg-[var(--soft)] text-[var(--ink)]">
                {project.status === 'uc' ? 'Under construction' : project.status === 'ready' ? 'Ready to move' : project.status}
              </span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 rounded">
                <ShieldCheck className="w-3 h-3" />
                RERA Registered: {project.reraNumber}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
              {project.name}
            </h1>

            <p className="text-sm text-[var(--muted)] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[var(--bright)]" />
              <span>Developed by</span>
              <Link
                href={`/builders/${project.builderId}`}
                className="text-[var(--bright)] font-semibold underline hover:opacity-90"
              >
                {project.builderName}
              </Link>
              {builder && (
                <span className="text-[11px] text-[var(--muted)]">
                  ({builder.score}/100 Grade {builder.grade})
                </span>
              )}
            </p>

            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed pt-2 max-w-2xl">
              {project.summary}
            </p>
          </div>

          {/* Right Metric Card */}
          <div className="lg:col-span-4 p-6 rounded-lg border border-[var(--line)] bg-[var(--soft)]/50 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">
                  NextMillion Score
                </span>
                <GradeBadge grade={project.grade} size="md" className="mt-1" />
              </div>
              <ScoreRing score={project.score} size="md" />
            </div>

            <div className="pt-3 border-t border-[var(--line)] space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Price Benchmark:</span>
                <strong className="text-[var(--bright)] font-serif text-sm">{formatPrice(project.pricePerSqFt)}/sq ft</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Budget Range:</span>
                <strong className="text-[var(--ink)]">{project.budgetBand}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Promised Delivery:</span>
                <strong className="text-[var(--ink)]">{project.possession}</strong>
              </div>
            </div>

            <ProjectDetailClient projectId={project.id} />
          </div>
        </div>
      </div>

      {/* Snapshot Specs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card-panel p-4 rounded-lg">
          <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Unit Configurations</span>
          <strong className="text-sm font-serif text-[var(--ink)]">{project.unitTypes}</strong>
        </div>
        <div className="card-panel p-4 rounded-lg">
          <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Launch Date</span>
          <strong className="text-sm font-serif text-[var(--ink)]">{project.launchDate}</strong>
        </div>
        <div className="card-panel p-4 rounded-lg">
          <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Micro-Market Benchmark</span>
          <strong className="text-sm font-serif text-[var(--bright)]">{formatPrice(project.pricePerSqFt)}/sq ft</strong>
        </div>
        <div className="card-panel p-4 rounded-lg">
          <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider block">Target Possession</span>
          <strong className="text-sm font-serif text-emerald-400">{project.possession}</strong>
        </div>
      </div>

      {/* Six Layer Score Breakdown */}
      <div className="card-panel p-6 sm:p-8 rounded-lg space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[var(--line)] pb-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
              Primary Sourced Due Diligence
            </span>
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)] mt-0.5">
              Six-Layer Due Diligence Audit
            </h2>
          </div>
          <Link href="/#score" className="text-xs text-[var(--bright)] underline hover:opacity-80">
            How Each Layer is Weighted →
          </Link>
        </div>

        <SixLayerBreakdown layerScores={project.layerScores} variant="grid" />
      </div>

      {/* Scenarios & Projections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 card-panel p-6 sm:p-8 rounded-lg space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
              Empirical Modeling
            </span>
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)] mt-0.5">
              Annual Projected Appreciation Scenarios
            </h3>
            <p className="text-xs text-[var(--muted)] mt-1">
              Derived from micro-market absorption trends and stated infrastructure assumptions.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)] space-y-1">
              <span className="text-[10px] uppercase text-[var(--muted)] font-semibold">Conservative</span>
              <strong className="font-serif text-2xl text-amber-400 block">{project.scenarios.conservative}%</strong>
              <span className="text-[10px] text-[var(--muted)]">Annualized gain</span>
            </div>
            <div className="p-4 rounded border-2 border-[var(--bright)] bg-[var(--bright)]/10 space-y-1 shadow-md">
              <span className="text-[10px] uppercase text-[var(--bright)] font-bold">Base Case</span>
              <strong className="font-serif text-2xl text-[var(--bright)] block">{project.scenarios.base}%</strong>
              <span className="text-[10px] text-[var(--ink)] font-medium">Model recommendation</span>
            </div>
            <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)] space-y-1">
              <span className="text-[10px] uppercase text-[var(--muted)] font-semibold">Optimistic</span>
              <strong className="font-serif text-2xl text-emerald-400 block">{project.scenarios.optimistic}%</strong>
              <span className="text-[10px] text-[var(--muted)]">Annualized gain</span>
            </div>
          </div>

          <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]/40 text-xs text-[var(--muted)] space-y-1.5">
            <strong className="text-[var(--ink)] block font-semibold">Underlying Assumptions:</strong>
            <p className="leading-relaxed">{project.assumptions}</p>
          </div>

          <DisclaimerNotice />
        </div>

        {/* Risk Flags & Verified Evidence Checklist */}
        <div className="lg:col-span-5 space-y-6">
          {/* Risk Flags */}
          <div className="card-panel p-6 rounded-lg space-y-3 border-rose-500/30">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>Documented Risk Flags</span>
            </h3>
            <ul className="space-y-2 text-xs text-[var(--muted)]">
              {project.riskFlags.map((risk, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span className="text-[var(--ink)] leading-snug">{risk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Evidence */}
          <div className="card-panel p-6 rounded-lg space-y-3 border-emerald-500/30 bg-emerald-950/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Evidence Checklist Verified</span>
            </h3>
            <ul className="space-y-2 text-xs text-emerald-200/90">
              {project.evidenceChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Data Sources */}
          <div className="card-panel p-5 rounded-lg space-y-2 text-xs">
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider font-semibold">
              Primary Data Feeds & As-Of Dates:
            </span>
            <ul className="space-y-1 text-[11px] text-[var(--muted)]">
              {project.dataSources.map((ds, i) => (
                <li key={i} className="flex justify-between border-b border-[var(--line)] py-1 last:border-0">
                  <span>{ds.name}</span>
                  <span className="font-mono text-[var(--bright)]">{ds.asOf}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Projects in same Corridor */}
      {relatedProjects.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-[var(--line)]">
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
              Related Projects in {project.marketName}
            </h3>
            <Link href="/listings" className="text-xs text-[var(--bright)] underline">
              View all listings →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedProjects.map((rel) => (
              <div key={rel.id} className="card-panel p-5 rounded-lg flex justify-between items-center hover:border-[var(--bright)] transition-colors">
                <div>
                  <span className="text-[10px] text-[var(--bright)] uppercase font-semibold">{rel.marketName}</span>
                  <h4 className="font-serif text-lg font-bold text-[var(--ink)]">{rel.name}</h4>
                  <p className="text-xs text-[var(--muted)]">By {rel.builderName}</p>
                </div>
                <div className="text-right space-y-1">
                  <GradeBadge grade={rel.grade} size="sm" />
                  <span className="block text-xs font-mono font-bold text-[var(--bright)]">
                    {formatPrice(rel.pricePerSqFt)}/sq ft
                  </span>
                  <Link
                    href={`/listings/${rel.slug}`}
                    className="text-xs text-[var(--bright)] underline block"
                  >
                    View Dossier →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
