'use client';

import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { useApp } from '@/lib/context/AppContext';

export const Footer: React.FC = () => {
  const { openRightOfReply, openRequestModal } = useApp();

  return (
    <footer className="footer" style={{ borderTop: '1px solid var(--line)', background: 'var(--card)', padding: '60px 0 40px' }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1.4fr) 1fr 1fr', gap: '48px', alignItems: 'start' }} className="footgrid-new">
          {/* Column 1: Brand & Disclaimer */}
          <div className="space-y-4">
            <BrandLogo size="lg" variant="vertical" href="/" />
            <div style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: 1.6, marginTop: '16px' }}>
              <p style={{ margin: '0 0 4px', color: 'var(--ink)' }}>We look beyond the sales pitch.</p>
              <p style={{ margin: '0 0 16px' }}>Gurgaon, Haryana, India</p>
              <p style={{ margin: 0, fontSize: '12px', opacity: 0.85, maxWidth: '420px', lineHeight: 1.65 }}>
                © 2026 NextMillion Realty. All rights reserved. All appreciation figures are projections based on stated assumptions, not guarantees or investment advice. Verify details independently.
              </p>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h4 style={{ font: '600 16px var(--font-fraunces), serif', color: 'var(--ink)', margin: '0 0 18px', letterSpacing: '-0.01em' }}>
              Explore
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '13px' }}>
              <Link href="/listings" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                Listings
              </Link>
              <Link href="/#score" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                NextMillion Score
              </Link>
              <Link href="/#leaderboard" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                Leaderboard
              </Link>
              <Link href="/#tools" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                Tools
              </Link>
              <Link href="/#magazine" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                Magazine
              </Link>
            </div>
          </div>

          {/* Column 3: Trust */}
          <div>
            <h4 style={{ font: '600 16px var(--font-fraunces), serif', color: 'var(--ink)', margin: '0 0 18px', letterSpacing: '-0.01em' }}>
              Trust
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '13px' }}>
              <Link href="/#independence" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                Independence policy
              </Link>
              <Link href="/sample-report" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                Sample report
              </Link>
              <button
                type="button"
                onClick={() => openRequestModal()}
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit' }}
                className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors"
              >
                Request a report
              </button>
              <button
                type="button"
                onClick={() => openRightOfReply()}
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit' }}
                className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors"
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
