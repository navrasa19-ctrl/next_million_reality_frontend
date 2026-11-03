'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';

export default function ScorePage() {
  const { openRequestModal } = useApp();

  // Interactive 6-layer simulator
  const [layers, setLayers] = useState({
    builder: 88,
    price: 82,
    rera: 91,
    market: 85,
    infra: 78,
    sentiment: 84
  });

  const totalScore = Math.round(
    (layers.builder + layers.price + layers.rera + layers.market + layers.infra + layers.sentiment) / 6
  );

  const getGrade = (s: number): { grade: 'A' | 'B' | 'C' | 'D'; label: string; desc: string } => {
    if (s >= 80) return { grade: 'A', label: 'Grade A · High confidence', desc: 'Institutional grade with proven delivery velocity, strong escrow compliance, and clean titles.' };
    if (s >= 65) return { grade: 'B', label: 'Grade B · Standard diligence', desc: 'Sound execution with manageable milestone variances and standard micro-market liquidity.' };
    if (s >= 50) return { grade: 'C', label: 'Grade C · Cautionary review', desc: 'Substantial delay history (>6 months), aggressive loading, or civic infrastructure dependencies.' };
    return { grade: 'D', label: 'Grade D · Speculative', desc: 'Critical litigations, active RERA complaint orders, or high promoter leverage.' };
  };

  const gradeInfo = getGrade(totalScore);

  return (
    <div className="section alt" id="score">
      <div className="wrap">
        {/* Navigation connection back to Home */}
        <div style={{ marginBottom: 20 }}>
          <Link href="/#score" className="textlink">
            ← Back to Home Score Section
          </Link>
        </div>

        {/* Section Header */}
        <div className="sectionhead">
          <div>
            <div className="eyebrow">The 6-layer audit system</div>
            <h1>The NextMillion Score, explained.</h1>
          </div>
          <span className="tagline">Deterministic mathematical weighting</span>
        </div>

        {/* 6 Layers Grid */}
        <div className="sixgrid" style={{ marginBottom: 40 }}>
          <div className="layercard">
            <div className="num">01</div>
            <h3>Builder track record</h3>
            <p>Past project completion rates, delay frequency, delivery variance and promoter stability across 15 years of Gurgaon deliveries.</p>
          </div>
          <div className="layercard">
            <div className="num">02</div>
            <h3>Price reality</h3>
            <p>Loading factor audit, true usable carpet rate, unbundled extra charges, payment milestone loading, and micro-market parity.</p>
          </div>
          <div className="layercard">
            <div className="num">03</div>
            <h3>RERA &amp; legal hygiene</h3>
            <p>Encumbrance certificates, bank escrow compliance, quarterly filing regularity, civil litigation history, and sanction validity.</p>
          </div>
          <div className="layercard">
            <div className="num">04</div>
            <h3>Micro-market dynamics</h3>
            <p>Inventory overhang, secondary resale velocity, historical absorption timeline, and upcoming competitive supply launches.</p>
          </div>
          <div className="layercard">
            <div className="num">05</div>
            <h3>Infrastructure dependency</h3>
            <p>GMDA master plan execution, arterial access roads, GMDA water pipelines, power substation readiness, and stormwater drainage.</p>
          </div>
          <div className="layercard">
            <div className="num">06</div>
            <h3>Customer sentiment</h3>
            <p>Buyer association forum filings, post-handover RWA dispute patterns, maintenance cost escalations, and structural snag logs.</p>
          </div>
        </div>

        {/* Interactive Score Simulator */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 32, borderRadius: 3, marginBottom: 40 }}>
          <div className="sectionhead" style={{ marginBottom: 24 }}>
            <div>
              <div className="eyebrow">Interactive Simulator</div>
              <h2 style={{ font: '600 26px Fraunces, serif', color: 'var(--ink)' }}>
                Test the 6-Layer Weighting Engine
              </h2>
            </div>
            <span className="tagline">Each layer carries equal 16.67% weighting</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
            {/* Sliders */}
            <div className="calculator" style={{ margin: 0 }}>
              {([
                { key: 'builder', label: '1. Builder Track Record' },
                { key: 'price', label: '2. Price Reality & Loading' },
                { key: 'rera', label: '3. RERA & Legal Hygiene' },
                { key: 'market', label: '4. Micro-Market Dynamics' },
                { key: 'infra', label: '5. Infrastructure Readiness' },
                { key: 'sentiment', label: '6. Sentiment & Snag Audits' }
              ] as const).map(({ key, label }) => (
                <div key={key} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{label}</span>
                    <strong style={{ color: 'var(--gold)', fontFamily: 'monospace' }}>{layers[key]} / 100</strong>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={layers[key]}
                    onChange={(e) => setLayers({ ...layers, [key]: Number(e.target.value) })}
                    style={{
                      width: '100%',
                      accentColor: 'var(--gold)',
                      background: 'var(--line)',
                      height: 6,
                      borderRadius: 3,
                      cursor: 'pointer'
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Score Result Card */}
            <div style={{ background: 'var(--soft)', border: '1px solid var(--line)', padding: 28, borderRadius: 3, textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 96, height: 96, borderRadius: '50%', border: '4px solid var(--gold)', fontSize: 36, fontWeight: 700, fontFamily: 'Fraunces, serif', color: 'var(--ink)', marginBottom: 16 }}>
                {totalScore}
              </div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.15em', color: 'var(--muted)', marginBottom: 6 }}>
                Calculated Composite Score
              </div>
              <div style={{ marginBottom: 12 }}>
                <span className={`gradebadge ${gradeInfo.grade.toLowerCase()}`} style={{ fontSize: 13, padding: '6px 14px' }}>
                  {gradeInfo.label}
                </span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 12, lineHeight: 1.6, maxWidth: 320, margin: '0 auto 20px' }}>
                {gradeInfo.desc}
              </p>
              <button
                onClick={() => openRequestModal()}
                className="btn gold"
                style={{ width: '100%' }}
              >
                Request project audit report ↗
              </button>
            </div>
          </div>
        </div>

        {/* Grade Bands Table */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 28, borderRadius: 3 }}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>Rating Architecture</div>
          <h3 style={{ font: '600 22px Fraunces, serif', color: 'var(--ink)', marginBottom: 16 }}>
            Institutional Grade Thresholds
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="leaderboard" style={{ width: '100%', textAlign: 'left' }}>
              <thead>
                <tr>
                  <th>Grade</th>
                  <th>Score Range</th>
                  <th>Classification</th>
                  <th>Institutional Diligence Implication</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="gradebadge a">Grade A</span></td>
                  <td><strong>80 – 100</strong></td>
                  <td style={{ color: 'var(--bright)', fontWeight: 600 }}>High Confidence</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>Superior delivery velocity, disciplined escrow accounting, minimal loading factor, clean title chain.</td>
                </tr>
                <tr>
                  <td><span className="gradebadge b">Grade B</span></td>
                  <td><strong>65 – 79</strong></td>
                  <td style={{ color: 'var(--gold)', fontWeight: 600 }}>Standard Diligence</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>Acceptable delivery track record with minor historic variances (&lt;6 months), standard developer capitalization.</td>
                </tr>
                <tr>
                  <td><span className="gradebadge c">Grade C</span></td>
                  <td><strong>50 – 64</strong></td>
                  <td style={{ color: '#fb923c', fontWeight: 600 }}>Cautionary Review</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>Milestone delays exceeding 6 months, high super-area loading, active buyer grievance proceedings.</td>
                </tr>
                <tr>
                  <td><span className="gradebadge c" style={{ borderColor: '#f87171', color: '#f87171', background: '#f8717115' }}>Grade D</span></td>
                  <td><strong>Below 50</strong></td>
                  <td style={{ color: '#f87171', fontWeight: 600 }}>Speculative / High Risk</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>Critical litigations, active RERA stop-construction or penalty orders, unverified title claims.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
