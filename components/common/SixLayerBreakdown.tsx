import React from 'react';
import { LayerScores } from '@/types';

interface SixLayerBreakdownProps {
  layerScores: LayerScores;
  className?: string;
  variant?: 'grid' | 'compact' | 'bars';
}

export const SixLayerBreakdown: React.FC<SixLayerBreakdownProps> = ({
  layerScores,
  className = '',
  variant = 'bars'
}) => {
  const layers = [
    {
      key: 'builder',
      name: 'Builder Track Record',
      symbol: '⌂',
      score: layerScores.builder,
      desc: 'Delivery velocity, past delay frequency & structural quality.'
    },
    {
      key: 'price',
      name: 'Price Benchmark',
      symbol: '₹',
      score: layerScores.price,
      desc: 'Comparison to registered sub-registrar transactions & loading.'
    },
    {
      key: 'rera',
      name: 'RERA & Compliance',
      symbol: '✓',
      score: layerScores.rera,
      desc: 'Escrow bank account discipline & quarterly progress filing fidelity.'
    },
    {
      key: 'market',
      name: 'Market Fundamentals',
      symbol: '⌖',
      score: layerScores.market,
      desc: 'Micro-market inventory absorption & arterial infrastructure status.'
    },
    {
      key: 'investment',
      name: 'Investment Outlook',
      symbol: '↗',
      score: layerScores.investment,
      desc: 'Conservative to optimistic scenario analysis & liquidity risk.'
    },
    {
      key: 'digital',
      name: 'Digital Transparency',
      symbol: '◎',
      score: layerScores.digital,
      desc: 'Public disclosure of sanctioned layouts, milestones & grievances.'
    }
  ];

  if (variant === 'grid') {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 ${className}`}>
        {layers.map((layer) => (
          <div
            key={layer.key}
            className="card-panel p-4 rounded flex flex-col justify-between hover:border-[#d9a94f]/50 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xl text-[var(--bright)]" aria-hidden="true">
                  {layer.symbol}
                </span>
                <span className="font-mono text-sm font-bold text-[var(--bright)]">
                  {layer.score}/100
                </span>
              </div>
              <h4 className="font-serif font-semibold text-sm mt-3 text-[var(--ink)]">
                {layer.name}
              </h4>
              <p className="text-[11px] text-[var(--muted)] mt-1 line-clamp-3 leading-snug">
                {layer.desc}
              </p>
            </div>

            <div className="w-full bg-[var(--soft)] h-1.5 rounded-full overflow-hidden mt-4 border border-[var(--line)]">
              <div
                className="h-full bg-gradient-to-r from-[#d9a94f] to-[#f0cf7a] rounded-full transition-all duration-700"
                style={{ width: `${layer.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${className}`}>
      {layers.map((layer) => (
        <div key={layer.key} className="space-y-1.5 text-xs">
          <div className="flex justify-between items-center text-[var(--ink)]">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="text-[var(--bright)] font-mono">{layer.symbol}</span>
              {layer.name}
            </span>
            <span className="font-mono font-bold text-[var(--bright)]">{layer.score}%</span>
          </div>
          <div className="w-full bg-[var(--soft)] h-2 rounded-full overflow-hidden border border-[var(--line)]">
            <div
              className="h-full bg-gradient-to-r from-[#8a5f14] via-[#d9a94f] to-[#f0cf7a] rounded-full transition-all duration-700"
              style={{ width: `${layer.score}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

