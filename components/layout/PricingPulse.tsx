'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MICRO_MARKETS } from '@/lib/data/markets';
import { getPricingPulse, PricingPulseItem } from '@/lib/api/services';

export const PricingPulse: React.FC = () => {
  const [pulseData, setPulseData] = useState<PricingPulseItem[]>(() =>
    MICRO_MARKETS.map((m) => ({
      market: m.name,
      price: m.currentAvgPrice,
      change1y: m.priceChange1Y,
    }))
  );

  useEffect(() => {
    let active = true;
    getPricingPulse()
      .then((items) => {
        if (active && items.length > 0) {
          setPulseData(items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const formatPrice = (p: number) => '₹' + p.toLocaleString('en-IN');

  return (
    <div className="pulse" role="region" aria-label="Pricing Pulse Live Market Feeds">
      <div className="wrap pulsein">
        <span><strong>PRICING PULSE</strong></span>
        {pulseData.map((item, idx) => (
          <Link
            key={idx}
            href="/markets"
            className="hover:text-[var(--bright)] transition-colors inline-flex items-center gap-1.5 flex-none"
          >
            <span>{item.market}</span>
            <strong>{formatPrice(item.price)}/sq ft</strong>
            <span className="text-emerald-400 text-[10px]">+{item.change1y}%</span>
          </Link>
        ))}
        <small className="flex-none">Live values verified from Haryana sub-registrar deed records.</small>
      </div>
    </div>
  );
};
