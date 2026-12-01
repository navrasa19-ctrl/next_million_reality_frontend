'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';

export default function IndependencePolicyPage() {
  const { openRequestModal, openRightOfReply } = useApp();

  return (
    <div className="section alt" id="independence">
      <div className="wrap">
        {/* Navigation connection back to Home */}
        <div style={{ marginBottom: 20 }}>
          <Link href="/#independence" className="textlink">
            ← Back to Home Independence Covenant
          </Link>
        </div>

        {/* Hero Split matching demo HTML */}
        <div className="split" style={{ marginBottom: 48 }}>
          <div>
            <div className="eyebrow">Our covenant with buyers</div>
            <h1 style={{ font: '600 44px/1.1 Fraunces, serif', color: 'var(--ink)', margin: '10px 0 16px' }}>
              Independent by design.<br />Accountable by law.
            </h1>
            <p style={{ color: 'var(--muted)', margin: '16px 0 24px', fontSize: 14, lineHeight: 1.7 }}>
              We do not accept brokerage fees, developer advertising, sponsored listings or placement fees. Our single obligation is to the buyer seeking verifiable truth before capital deployment.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                className="btn gold"
                onClick={() => openRequestModal()}
              >
                Request a report →
              </button>
              <Link className="btn outline" href="/#score">
                Explore scoring methodology
              </Link>
            </div>
          </div>

          <div className="darkpanel">
            <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
              <div style={{ fontSize: 24, color: 'var(--gold)', lineHeight: 1 }}>✓</div>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: 14, color: 'var(--ink)' }}>Zero builder commission</h4>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
                  We receive zero transaction percentages, referral cuts, or sales incentives from property developers.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
              <div style={{ fontSize: 24, color: 'var(--gold)', lineHeight: 1 }}>✓</div>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: 14, color: 'var(--ink)' }}>Algorithmic scoring</h4>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
                  Scores derive deterministically from audited primary records and regulatory filings, not editorial favour or sales partnerships.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
              <div style={{ fontSize: 24, color: 'var(--gold)', lineHeight: 1 }}>✓</div>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: 14, color: 'var(--ink)' }}>Right of reply</h4>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
                  Builders may submit verifiable corrections; our research desk audits primary documents before amending records.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16 }}>
              <div style={{ fontSize: 24, color: 'var(--gold)', lineHeight: 1 }}>✓</div>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: 14, color: 'var(--ink)' }}>Public audit log</h4>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
                  All score revisions, data updates, and methodology adjustments are transparently time-stamped and recorded.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed 4 Covenant Pillars */}
        <div style={{ marginBottom: 48 }}>
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Institutional Pillars</div>
              <h2 style={{ font: '600 28px Fraunces, serif', color: 'var(--ink)' }}>
                The Four Pillars of Analytical Autonomy
              </h2>
            </div>
            <span className="tagline">Guaranteed structural firewall</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 24, borderRadius: 3, borderLeft: '4px solid var(--gold)' }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>
                Pillar 01
              </div>
              <h3 style={{ font: '600 18px Fraunces, serif', color: 'var(--ink)', margin: '0 0 10px' }}>
                Zero Transaction Fees
              </h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                NextMillion Realty does not broker real estate transactions. When you purchase an apartment, we do not receive 1% or 2% from the builder. Our model is buyer-funded research dossiers.
              </p>
            </div>

            <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 24, borderRadius: 3, borderLeft: '4px solid var(--gold)' }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>
                Pillar 02
              </div>
              <h3 style={{ font: '600 18px Fraunces, serif', color: 'var(--ink)', margin: '0 0 10px' }}>
                No Paid Listings or Sponsored Badges
              </h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                Developers cannot pay to be featured at the top of our listings or leaderboard. Position is strictly determined by audited criteria and objective financial scenarios.
              </p>
            </div>

            <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 24, borderRadius: 3, borderLeft: '4px solid var(--gold)' }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>
                Pillar 03
              </div>
              <h3 style={{ font: '600 18px Fraunces, serif', color: 'var(--ink)', margin: '0 0 10px' }}>
                The Advisory Firewall
              </h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                If a developer engages our advisory team for a structural marketing audit, that engagement is air-gapped from our scoring desk. Analysts computing scores have zero awareness of developer contracts.
              </p>
            </div>

            <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 24, borderRadius: 3, borderLeft: '4px solid var(--gold)' }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>
                Pillar 04
              </div>
              <h3 style={{ font: '600 18px Fraunces, serif', color: 'var(--ink)', margin: '0 0 10px' }}>
                Explicit Scenario Declares
              </h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                We do not promise capital appreciation. Every projection is published as a 3-tier range (Conservative, Base, Optimistic) with declared mathematical compounding formulas and disclaimers.
              </p>
            </div>
          </div>
        </div>

        {/* Right of Reply Protocol */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 32, borderRadius: 3 }}>
          <div className="split" style={{ alignItems: 'center' }}>
            <div>
              <div className="eyebrow">Builder Redressal</div>
              <h2 style={{ font: '600 26px Fraunces, serif', color: 'var(--ink)', margin: '6px 0 12px' }}>
                The Right of Reply &amp; Correction Protocol
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                We believe in rigorous accountability. If a promoter, architect, or legal counsel identifies a verified factual discrepancy in our audit, they may initiate a formal Right of Reply review. If court disposals, revised bank escrow certificates, or sanctioned building plan revisions substantiate the claim, we update the database immediately and log the correction in our public ledger.
              </p>
            </div>

            <div style={{ textAlign: 'center', background: 'var(--soft)', border: '1px solid var(--line)', padding: 24, borderRadius: 3 }}>
              <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--gold)', display: 'block', marginBottom: 8, fontWeight: 700 }}>
                Dispute &amp; Correction Window
              </span>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>
                Verified requests are evaluated within 5 business days by an independent researcher.
              </p>
              <button
                type="button"
                onClick={() => openRightOfReply()}
                className="btn gold"
                style={{ width: '100%' }}
              >
                Submit factual review request ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
