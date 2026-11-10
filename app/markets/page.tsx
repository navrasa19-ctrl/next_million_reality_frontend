import React from 'react';
import Link from 'next/link';
import { getMarkets } from '@/lib/api/services';
import { MapPin, ArrowRight } from 'lucide-react';

export default async function MarketsHubPage() {
  const markets = await getMarkets();
  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  return (
    <div className="wrap py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <MapPin className="w-4 h-4" />
          <span>Regional Sourced Index</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Gurgaon Micro-Markets Hub
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Every micro-market in Gurgaon operates on distinct infrastructure dependencies, absorption rates, and developer loading patterns. Explore verified data feeds by corridor.
        </p>
      </div>

      {/* Markets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {markets.map((market) => (
          <div
            key={market.id}
            className="card-panel p-6 rounded-lg flex flex-col justify-between hover:border-[var(--bright)]/60 transition-all duration-300 space-y-6"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                    {market.status}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[var(--ink)] hover:text-[var(--bright)] transition-colors mt-0.5">
                    <Link href={`/markets/${market.slug}`}>
                      {market.name}
                    </Link>
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-emerald-400 font-mono font-bold">
                    +{market.priceChange1Y}% 1Y
                  </span>
                </div>
              </div>

              {/* Price Benchmark Box */}
              <div className="p-3.5 rounded border border-[var(--line)] bg-[var(--soft)]/50 flex justify-between items-center">
                <span className="text-xs text-[var(--muted)]">Current Average Benchmark</span>
                <strong className="text-base font-serif text-[var(--bright)]">
                  {formatPrice(market.currentAvgPrice)}/sq ft
                </strong>
              </div>

              <p className="text-xs text-[var(--muted)] line-clamp-3 leading-relaxed">
                {market.summary}
              </p>

              {/* Infrastructure Snippet */}
              <div className="space-y-1.5 text-xs">
                <span className="text-[10px] uppercase font-semibold text-[var(--bright)] tracking-wider">
                  Key Infrastructure Drivers:
                </span>
                <ul className="space-y-1 text-[11px] text-[var(--muted)]">
                  {market.infrastructureHighlights.slice(0, 2).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 line-clamp-1">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex justify-between items-center text-xs">
              <span className="text-[10px] text-[var(--muted)] font-mono">
                As of {market.asOfDate}
              </span>
              <Link
                href={`/markets/${market.slug}`}
                className="gold-btn px-4 py-2 rounded text-xs font-semibold flex items-center gap-1"
              >
                <span>Market Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
