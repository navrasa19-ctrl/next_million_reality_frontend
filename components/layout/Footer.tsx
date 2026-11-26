'use client';

import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { useApp } from '@/lib/context/AppContext';

export const Footer: React.FC = () => {
  const { openRightOfReply, openRequestModal } = useApp();

  return (
    <footer className="footer bg-[#07080A] border-t border-white/5 py-14 sm:py-16 text-[#F4F4F0]">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start footgrid-new">
          {/* Column 1: Brand & Disclaimer (Original Content) */}
          <div className="md:col-span-6 space-y-4">
            <BrandLogo size="lg" />
            <div className="text-sm text-[#A1A5B0] leading-relaxed mt-4 space-y-2">
              <p className="text-[#F4F4F0] font-medium">We look beyond the sales pitch.</p>
              <p>Gurgaon, Haryana, India</p>
              <p className="text-xs text-[#646A78] max-w-md leading-relaxed pt-1">
                © 2026 NextMillion Realty. All rights reserved. All appreciation figures are projections based on stated assumptions, not guarantees or investment advice. Verify details independently.
              </p>
            </div>
          </div>

          {/* Column 2: Explore (Original Fields) */}
          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-base text-[#F4F4F0] mb-5 tracking-tight">
              Explore
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <Link href="/listings" className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors">
                Listings
              </Link>
              <Link href="/#score" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                NextMillion Score
              </Link>
              <Link href="/#leaderboard" className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors">
                Leaderboard
              </Link>
              <Link href="/#tools" className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors">
                Tools
              </Link>
              <Link href="/#magazine" className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors">
                Magazine
              </Link>
            </div>
          </div>

          {/* Column 3: Trust (Original Fields) */}
          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-base text-[#F4F4F0] mb-5 tracking-tight">
              Trust
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <Link href="/#independence" className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors">
                Independence policy
              </Link>
              <Link href="/sample-report" className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors">
                Sample report
              </Link>
              <button
                type="button"
                onClick={() => openRequestModal()}
                className="text-left text-[#A1A5B0] hover:text-[#D9B878] transition-colors cursor-pointer p-0 bg-transparent border-none font-inherit"
              >
                Request a report
              </button>
              <button
                type="button"
                onClick={() => openRightOfReply()}
                className="text-left text-[#A1A5B0] hover:text-[#D9B878] transition-colors cursor-pointer p-0 bg-transparent border-none font-inherit"
              >
                Corrections and right of reply
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
