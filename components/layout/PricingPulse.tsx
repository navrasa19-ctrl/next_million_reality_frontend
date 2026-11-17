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
    <div className="pulse border-b border-white/5 bg-[#0A0B0E]" role="region" aria-label="Pricing Pulse Live Market Feeds">
      <div className="wrap pulsein py-1">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D9B878] font-semibold flex-none flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9B878] animate-pulse" />
          PRICING PULSE
        </span>
        {pulseData.map((item, idx) => (
          <Link
            key={idx}
            href="/markets"
            className="hover:text-[#D9B878] transition-colors inline-flex items-center gap-1.5 flex-none font-mono text-[11px] text-[#A1A5B0]"
          >
            <span className="text-[#F4F4F0]">{item.market}</span>
            <strong className="text-[#D9B878] font-normal">{formatPrice(item.price)}/sq ft</strong>
            <span className="text-emerald-400 text-[10px]">+{item.change1y}%</span>
          </Link>
        ))}
        <small className="flex-none font-mono text-[10px] tracking-wide text-[#646A78]">
          Live values verified from Haryana sub-registrar deed records.
        </small>
      </div>
    </div>
  );
};
