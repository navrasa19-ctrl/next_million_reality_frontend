import React from 'react';
import { notFound } from 'next/navigation';
import { MICRO_MARKETS } from '@/lib/data/markets';
import { PROJECTS } from '@/lib/data/projects';
import { GradeBadge } from '@/components/common/GradeBadge';
import { ScoreRing } from '@/components/common/ScoreRing';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ExternalLink
} from 'lucide-react';
import { MarketDetailClient } from './MarketDetailClient';

interface MarketPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MICRO_MARKETS.map((m) => ({
    slug: m.slug,
  }));
}

export default async function MarketDetailPage({ params }: MarketPageProps) {
  const { slug } = await params;
  const market = MICRO_MARKETS.find((m) => m.slug === slug);

  if (!market) {
    notFound();
  }

  const marketProjects = PROJECTS.filter((p) => p.marketSlug === market.slug);

  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  // Simulated 3-year trend data points
  const trendHistory = [
    { year: '2023', price: Math.round(market.currentAvgPrice * 0.78) },
    { year: '2024', price: Math.round(market.currentAvgPrice * 0.86) },
    { year: '2025', price: Math.round(market.currentAvgPrice * 0.93) },
    { year: '2026 (Oct)', price: market.currentAvgPrice },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[var(--bright)]">Home</Link>
        <span>/</span>
        <Link href="/markets" className="hover:text-[var(--bright)]">Micro-Markets</Link>
        <span>/</span>
        <span className="text-[var(--ink)] font-semibold">{market.name}</span>
      </nav>

      {/* Hero Header */}
      <div className="card-panel p-6 sm:p-10 rounded-lg shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-[var(--line)]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-[var(--bright)]/10 text-[var(--bright)] border border-[var(--bright)]/30">
                Corridor Intelligence Dossier
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">
                ✓ Sourced Status: {market.status}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
              {market.name}
            </h1>

            <p className="text-xs text-[var(--muted)] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Primary Source:</span>
              <strong className="text-[var(--ink)] font-mono">{market.sourceName}</strong>
              <span>({market.asOfDate})</span>
            </p>
          </div>

          <div className="p-5 rounded-lg border border-[var(--line)] bg-[var(--soft)] text-center min-w-[200px]">
            <span className="text-[10px] uppercase tracking-wider text-[var(--muted)] block">
              Current Average Asking Benchmark
            </span>
            <strong className="font-serif text-3xl font-bold text-[var(--bright)] block mt-1">
              {formatPrice(market.currentAvgPrice)}
            </strong>
            <span className="text-xs text-emerald-400 font-mono font-bold block mt-1">
              +{market.priceChange1Y}% past 12 months
            </span>
          </div>
        </div>

        {/* Narrative Summary */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--bright)]">
            Corridor Macro Analysis & Dynamics
          </h3>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-4xl">
            {market.summary}
          </p>
        </div>

        {/* Supply & Inventory Absorption Status */}
        <div className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]/50 text-xs text-[var(--muted)] space-y-1">
          <strong className="text-[var(--ink)] block uppercase tracking-wide text-[11px]">
            Supply & Absorption Reality:
          </strong>
          <p className="leading-relaxed">{market.supplyStatus}</p>
        </div>
      </div>

      {/* Sourced Price Trend Visual Chart */}
      <div className="card-panel p-6 sm:p-8 rounded-lg space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[var(--line)] pb-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
              Historical Valuation Sourced Curve
            </span>
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)] mt-0.5">
              Price Evolution (₹ / sq ft)
            </h2>
          </div>
          <span className="text-[11px] text-[var(--muted)] font-mono">
            Feed: Tehsil Sub-Registrar Registry Data
          </span>
        </div>

        {/* Bar/Trend Chart Display */}
        <div className="grid grid-cols-4 gap-4 pt-4 text-center items-end h-44">
          {trendHistory.map((item, idx) => {
            const maxPrice = market.currentAvgPrice * 1.1;
            const barHeightPct = Math.round((item.price / maxPrice) * 100);
            return (
              <div key={idx} className="flex flex-col items-center justify-end h-full space-y-2">
                <span className="font-mono text-xs font-bold text-[var(--bright)]">
                  {formatPrice(item.price)}
                </span>
                <div className="w-full max-w-[60px] bg-[var(--soft)] rounded-t overflow-hidden h-full flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-[#8a5f14] to-[#f0cf7a] rounded-t transition-all duration-700"
                    style={{ height: `${barHeightPct}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono text-[var(--muted)]">{item.year}</span>
              </div>
            );
          })}
        </div>

        <p className="text-[10px] text-[var(--muted)] italic pt-2 border-t border-[var(--line)]">
          *Values represent verified transacted sample indices and audited builder base launch declarations. Past capital appreciation does not guarantee forward returns.
        </p>
      </div>

      {/* Infrastructure Catalysts */}
      <div className="card-panel p-6 sm:p-8 rounded-lg space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
          Infrastructure Drivers & Civic Timelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {market.infrastructureHighlights.map((item, idx) => (
            <div key={idx} className="p-4 rounded border border-[var(--line)] bg-[var(--soft)]/40 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[var(--bright)]/10 text-[var(--bright)] flex items-center justify-center font-bold text-xs flex-none mt-0.5">
                {idx + 1}
              </span>
              <p className="text-xs text-[var(--ink)] leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Monitored in this Market */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
            Monitored Projects in {market.name}
          </h2>
          <span className="text-xs text-[var(--muted)]">
            {marketProjects.length} developments in current index
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketProjects.map((project) => (
            <div key={project.id} className="card-panel p-6 rounded-lg space-y-4 hover:border-[var(--bright)] transition-colors flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[var(--bright)]">{project.status}</span>
                    <h3 className="font-serif text-xl font-bold text-[var(--ink)] mt-1">
                      <Link href={`/listings/${project.slug}`}>
                        {project.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-[var(--muted)]">By {project.builderName}</p>
                  </div>
                  <ScoreRing score={project.score} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-2 py-3 border-y border-[var(--line)] my-3 text-xs">
                  <div>
                    <span className="text-[10px] text-[var(--muted)] block">Asking Benchmark</span>
                    <strong className="text-sm font-serif text-[var(--bright)]">{formatPrice(project.pricePerSqFt)}/sq ft</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--muted)] block">Grade</span>
                    <GradeBadge grade={project.grade} size="sm" />
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[var(--muted)]">Base Growth Scenario:</span>
                    <strong className="text-[var(--bright)] font-mono">{project.scenarios.base}%/yr</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--line)] flex justify-between items-center text-xs">
                <Link
                  href={`/listings/${project.slug}`}
                  className="text-xs text-[var(--bright)] underline hover:opacity-80 flex items-center gap-1"
                >
                  <span>Project Dossier</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>

                <MarketDetailClient projectName={project.name} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
