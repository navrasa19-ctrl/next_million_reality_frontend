'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';

export default function ToolsHubPage() {
  const { openRequestModal } = useApp();

  // Appreciation Calculator State
  const [amount, setAmount] = useState<number>(25000000);
  const [years, setYears] = useState<number>(5);
  const [lowRate, setLowRate] = useState<number>(6.5);
  const [baseRate, setBaseRate] = useState<number>(10.8);
  const [highRate, setHighRate] = useState<number>(14.2);

  // Carpet loading checker state
  const [superArea, setSuperArea] = useState<number>(2400);
  const [carpetArea, setCarpetArea] = useState<number>(1650);
  const [quotedRate, setQuotedRate] = useState<number>(18500);

  const formatCurrency = (val: number) => '₹' + Math.round(val).toLocaleString('en-IN');

  const calcFutureValue = (principal: number, rate: number, y: number) => {
    return principal * Math.pow(1 + rate / 100, y);
  };

  const conservativeVal = calcFutureValue(amount, lowRate, years);
  const baseVal = calcFutureValue(amount, baseRate, years);
  const optimisticVal = calcFutureValue(amount, highRate, years);

  // Loading calculation
  const loadingFactor = superArea > carpetArea ? Math.round(((superArea - carpetArea) / carpetArea) * 100) : 0;
  const trueCarpetRate = carpetArea > 0 ? Math.round((superArea * quotedRate) / carpetArea) : quotedRate;

  return (
    <div className="section" id="tools">
      <div className="wrap">
        {/* Navigation connection back to Home */}
        <div style={{ marginBottom: 20 }}>
          <Link href="/#tools" className="textlink">
            ← Back to Home Tools Section
          </Link>
        </div>

        {/* Section Header */}
        <div className="sectionhead">
          <div>
            <div className="eyebrow">Interactive research tools</div>
            <h1>Model before you allocate capital.</h1>
          </div>
          <span className="tagline">Scenario-based financial projections</span>
        </div>

        {/* Primary Tool Grid matching demo HTML */}
        <div className="toolgrid" style={{ marginBottom: 40 }}>
          {/* Tool 1: Investment appreciation calculator */}
          <div className="tool">
            <h3>Investment appreciation calculator</h3>
            <p>
              Forecast returns across conservative, base and optimistic growth trajectories with explicit compounding assumptions.
            </p>
            <div className="calculator">
              <label htmlFor="amount">Investment amount (₹)</label>
              <input
                id="amount"
                type="number"
                value={amount}
                step={500000}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
              />

              <label htmlFor="years">Holding horizon (years)</label>
              <input
                id="years"
                type="number"
                value={years}
                min={1}
                max={20}
                onChange={(e) => setYears(Math.max(1, Number(e.target.value) || 1))}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                <div>
                  <label htmlFor="low">Low %</label>
                  <input
                    id="low"
                    type="number"
                    value={lowRate}
                    step={0.1}
                    onChange={(e) => setLowRate(Number(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label htmlFor="base">Base %</label>
                  <input
                    id="base"
                    type="number"
                    value={baseRate}
                    step={0.1}
                    onChange={(e) => setBaseRate(Number(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label htmlFor="high">High %</label>
                  <input
                    id="high"
                    type="number"
                    value={highRate}
                    step={0.1}
                    onChange={(e) => setHighRate(Number(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="resultgrid" id="calcResults">
                <div className="result">
                  <small>Conservative · {lowRate}%</small>
                  <strong>{formatCurrency(conservativeVal)}</strong>
                  <small>Gain: {formatCurrency(conservativeVal - amount)}</small>
                </div>
                <div className="result">
                  <small>Base · {baseRate}%</small>
                  <strong>{formatCurrency(baseVal)}</strong>
                  <small>Gain: {formatCurrency(baseVal - amount)}</small>
                </div>
                <div className="result">
                  <small>Optimistic · {highRate}%</small>
                  <strong>{formatCurrency(optimisticVal)}</strong>
                  <small>Gain: {formatCurrency(optimisticVal - amount)}</small>
                </div>
              </div>

              <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--muted)' }}>
                  Need a certified valuation report for this capital outlay?
                </span>
                <button
                  type="button"
                  onClick={() => openRequestModal()}
                  className="btn gold"
                  style={{ padding: '8px 14px', fontSize: 12 }}
                >
                  Request dossier ↗
                </button>
              </div>
            </div>
          </div>

          {/* Tool 2: Side-by-side project comparison */}
          <div className="tool">
            <h3>Side-by-side project comparison</h3>
            <p>
              Evaluate multiple Gurgaon developments on identical due-diligence criteria without marketing noise.
            </p>
            <div style={{ marginTop: 16, border: '1px dashed var(--line)', padding: 24, textAlign: 'center', background: 'var(--card)' }}>
              <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 16px', lineHeight: 1.6 }}>
                Select monitored projects to contrast composite builder scores, true carpet rates, RERA escrow compliance, and projected 5-year capital appreciation.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link className="btn gold" href="/tools/compare">
                  Launch Comparator Matrix ↗
                </Link>
                <Link className="btn outline" href="/#listings">
                  Select from listings ↑
                </Link>
              </div>
            </div>

            {/* Quick Preview Matrix */}
            <div style={{ marginTop: 20 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Monitored Benchmarks</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {PROJECTS.slice(0, 3).map((p) => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 3, fontSize: 12 }}>
                    <div>
                      <strong style={{ color: 'var(--ink)' }}>{p.name}</strong>
                      <span style={{ color: 'var(--muted)', marginLeft: 8 }}>{p.marketName}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{p.score}/100</span>
                      <span className={`gradebadge ${p.grade.toLowerCase()}`}>{p.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Tool: Loading Factor Reality Checker */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 32, borderRadius: 3 }}>
          <div className="sectionhead" style={{ marginBottom: 20 }}>
            <div>
              <div className="eyebrow">Forensic Cost Audit</div>
              <h2 style={{ font: '600 24px Fraunces, serif', color: 'var(--ink)' }}>
                Carpet Area Loading &amp; True Cost Auditor
              </h2>
            </div>
            <span className="tagline">Unmask phantom square footage</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}>
            <div className="calculator" style={{ margin: 0 }}>
              <label htmlFor="superArea">Super Area Quoted (sq.ft)</label>
              <input
                id="superArea"
                type="number"
                value={superArea}
                onChange={(e) => setSuperArea(Number(e.target.value) || 0)}
              />

              <label htmlFor="carpetArea">RERA Net Usable Carpet Area (sq.ft)</label>
              <input
                id="carpetArea"
                type="number"
                value={carpetArea}
                onChange={(e) => setCarpetArea(Number(e.target.value) || 0)}
              />

              <label htmlFor="quotedRate">Quoted Base Price per Super sq.ft (₹)</label>
              <input
                id="quotedRate"
                type="number"
                value={quotedRate}
                step={500}
                onChange={(e) => setQuotedRate(Number(e.target.value) || 0)}
              />
            </div>

            <div style={{ background: 'var(--soft)', border: '1px solid var(--line)', padding: 24, borderRadius: 3, textAlign: 'center' }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--muted)', marginBottom: 6 }}>
                Audited Loading Factor
              </div>
              <div style={{ font: '700 36px Fraunces, serif', color: loadingFactor > 35 ? '#f87171' : 'var(--gold)', marginBottom: 8 }}>
                {loadingFactor}%
              </div>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>
                {loadingFactor > 35
                  ? 'High loading. Over 35% of your purchase price is allocated to phantom or common super area.'
                  : 'Standard market loading within typical high-rise parameters.'}
              </p>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                <span style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>
                  True Rate on Net Usable Carpet Area
                </span>
                <strong style={{ fontSize: 20, color: 'var(--bright)', fontFamily: 'Fraunces, serif' }}>
                  {formatCurrency(trueCarpetRate)} / carpet sq.ft
                </strong>
                <span style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
                  Difference: +{formatCurrency(trueCarpetRate - quotedRate)}/sq.ft over brochure pitch
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
