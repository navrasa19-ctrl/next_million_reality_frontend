import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footgrid">
          {/* Brand Column */}
          <div className="space-y-3">
            <BrandLogo size="md" />
            <p className="tagline">“We look beyond the sales pitch.”</p>
            <p className="text-xs text-[var(--muted)] leading-relaxed max-w-sm">
              NextMillion Realty is an independent real estate intelligence agency for the Gurgaon market. Evidence before opinion, ranges over false certainties, and zero developer commissions.
            </p>
            <div className="text-[11px] text-[var(--muted)] space-y-1 pt-1">
              <p>Gurgaon, Haryana 122002, India</p>
              <p>intelligence@nextmillionrealty.in</p>
              <p className="text-[var(--gold)] font-medium">Strict Independence Wall · 0% Developer Commission</p>
            </div>
          </div>

          {/* Column 1: Intelligence */}
          <div>
            <h4>Intelligence</h4>
            <Link href="/listings">Project Listings</Link>
            <Link href="/score">NextMillion Score</Link>
            <Link href="/leaderboard">Public Leaderboard</Link>
            <Link href="/markets">Micro-markets</Link>
            <Link href="/builders">Builders Directory</Link>
          </div>

          {/* Column 2: Tools & Journal */}
          <div>
            <h4>Tools & Journal</h4>
            <Link href="/tools/appreciation-calculator">Appreciation Calculator</Link>
            <Link href="/tools/compare">Project Comparator</Link>
            <Link href="/magazine">The Journal</Link>
            <Link href="/ask-the-founder">Ask the Founder</Link>
            <Link href="/sample-report">Sample Report Card</Link>
          </div>

          {/* Column 3: Governance */}
          <div>
            <h4>Governance</h4>
            <Link href="/methodology">Methodology v1.0</Link>
            <Link href="/independence-policy">Independence Policy</Link>
            <Link href="/pricing">Pricing & Tiers</Link>
            <Link href="/developers">Developer Audits</Link>
            <Link href="/about">About Us</Link>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="border-t border-[var(--line)] mt-8 pt-6">
          <p className="disclaimer">
            <strong>Mandatory Regulatory & Investment Disclaimer:</strong> All project names, builders, prices, scores, grades, RERA references and appreciation scenarios on this platform are research intelligence and mathematical scenarios based on stated assumptions, Haryana RERA public records, and sub-registrar transaction benchmarks. They are not investment advice or guaranteed returns. Real estate values fluctuate. Buyers must independently verify all approvals before committing funds.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="footbottom">
          <span>© 2026 NextMillion Realty. Independent research intelligence. Zero developer commissions.</span>
          <div className="flex items-center gap-4 flex-wrap">
            <Link href="/privacy" className="hover:text-[var(--gold)] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--gold)] transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-[var(--gold)] transition-colors">Regulatory Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
