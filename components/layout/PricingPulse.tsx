'use client';

import React from 'react';
import Link from 'next/link';
import { MICRO_MARKETS } from '@/lib/data/markets';

export const PricingPulse: React.FC = () => {
  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  return (
    <div className="pulse" role="region" aria-label="Pricing Pulse Live Market Feeds">
      <div className="wrap pulsein">
        <span><strong>PRICING PULSE</strong></span>
        {MICRO_MARKETS.map((market) => (
          <Link
            key={market.id}
            href={`/markets/${market.slug}`}
            className="hover:text-[var(--bright)] transition-colors inline-flex items-center gap-1.5 flex-none"
          >
            <span>{market.name}</span>
            <strong>{formatPrice(market.currentAvgPrice)}/sq ft</strong>
            <span className="text-emerald-400 text-[10px]">+{market.priceChange1Y}%</span>
          </Link>
        ))}
        <small className="flex-none">Live values verified from Haryana sub-registrar deed records.</small>
      </div>
    </div>
  );
};
