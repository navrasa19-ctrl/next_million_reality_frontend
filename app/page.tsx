'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { BUILDERS } from '@/lib/data/builders';
import { Project } from '@/types';
import { getProjects } from '@/lib/api/services';

export default function HomePage() {
  const { openRequestModal, openQuickView } = useApp();
  const [projects, setProjects] = useState<Project[]>(PROJECTS);

  useEffect(() => {
    let active = true;
    getProjects().then((items) => {
      if (active && items.length > 0) setProjects(items);
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  // Project filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMarket, setSelectedMarket] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.builderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.marketName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMarket = !selectedMarket || p.marketName === selectedMarket;
    const matchesStatus = !selectedStatus || p.status === selectedStatus;
    return matchesSearch && matchesMarket && matchesStatus;
  });

  // Interactive Calculator State (matching demo)
  const [calcAmount, setCalcAmount] = useState<number>(10000000);
  const [calcYears, setCalcYears] = useState<number>(5);
  const [calcLow, setCalcLow] = useState<number>(3);
  const [calcBase, setCalcBase] = useState<number>(6);
  const [calcHigh, setCalcHigh] = useState<number>(9);

  const calculateScenario = (rate: number) => {
    const val = calcAmount * Math.pow(1 + rate / 100, calcYears);
    return '₹' + (val / 1000000).toFixed(2) + 'M';
  };

  return (
    <main id="home">
      {/* 1. HERO SECTION */}
      <section className="wrap hero">
        <div>
          <div className="eyebrow">Independent real estate intelligence · Gurgaon</div>
          <h1>
            Know before<br />
            you <em>buy.</em>
          </h1>
          <p className="lead">
            Property decisions deserve more than a sales pitch. Get evidence-led insights on builders, projects, risks and potential returns — before you commit your next million.
          </p>
          <div className="herobtns">
            <button className="btn gold" onClick={() => openRequestModal()}>
              <span>Get your free report</span>
              <span aria-hidden="true">↗</span>
            </button>
            <Link className="btn outline" href="/sample-report">
              Explore a sample report
            </Link>
          </div>
          <div className="proof">
            <span className="dot" />
            <span>Independent by design. Evidence before opinion.</span>
          </div>
          <p className="tagline" style={{ marginTop: '12px' }}>
            “We look beyond the sales pitch.”
          </p>
        </div>

        {/* Illustrative Builder Report Card Visual */}
        <div className="report-art" aria-label="Illustrative Builder Report Card visual">
          <div className="report-top">
            <div className="report-brand">
              NextMillion Realty
              <small>BUILDER REPORT CARD</small>
            </div>
            <span className="report-chip">ILLUSTRATIVE PREVIEW</span>
          </div>
          <h2>
            Look closer.<br />
            Decide smarter.
          </h2>
          <p>A six-layer view of the things that matter.</p>

          <div className="report-score">
            <div className="ring">
              —<small>/ 100</small>
            </div>
            <div className="scoremeta">
              <b>NextMillion Score</b>
              <span style={{ fontSize: '11px', color: '#c9c0aa' }}>
                Awaiting verified project data
              </span>
              <br />
              <span className="grade">GRADE NOT ASSIGNED</span>
            </div>
          </div>

          <div className="layerlist">
            <div className="layer">
              Builder track record
              <div className="track"><i style={{ width: '68%' }} /></div>
            </div>
            <div className="layer">
              Price benchmark
              <div className="track"><i style={{ width: '75%' }} /></div>
            </div>
            <div className="layer">
              RERA & compliance
              <div className="track"><i style={{ width: '82%' }} /></div>
            </div>
            <div className="layer">
              Market fundamentals
              <div className="track"><i style={{ width: '62%' }} /></div>
            </div>
            <div className="layer">
              Investment outlook
              <div className="track"><i style={{ width: '57%' }} /></div>
            </div>
            <div className="layer">
              Digital transparency
              <div className="track"><i style={{ width: '70%' }} /></div>
            </div>
          </div>
          <div className="mocknote">VISUAL ONLY · NOT A LIVE RATING</div>
        </div>
      </section>

      {/* 2. THREE PILLARS (ALT SECTION) */}
      <section className="section alt">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">A clearer way to decide</div>
              <h2>Confidence comes from evidence.</h2>
            </div>
            <p>
              Property research should be understandable, traceable and honest about what is not yet known.
            </p>
          </div>
          <div className="grid3">
            <article className="card">
              <div className="num">01</div>
              <h3>Look beyond the brochure</h3>
              <p>
                Bring project facts, delivery history, RERA details and market context into one readable view.
              </p>
            </article>
            <article className="card">
              <div className="num">02</div>
              <h3>See the whole picture</h3>
              <p>
                Six distinct research layers help you understand strengths, trade-offs and unanswered questions.
              </p>
            </article>
            <article className="card">
              <div className="num">03</div>
              <h3>Keep independence intact</h3>
              <p>
                No paid placements, no commissions and no developer relationship that buys a better score.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. PROJECT LISTINGS SECTION */}
      <section className="section" id="listings">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Explore the market</div>
              <h2>Projects worth a closer look.</h2>
            </div>
            <p>
              Browse projects through a research-first lens. Published rankings will be driven by the documented model — never by advertising.
            </p>
          </div>

          {/* Filter Bar */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <input
              id="projectSearch"
              placeholder="Search projects or locations"
              aria-label="Search projects"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: '1',
                minWidth: '200px',
                padding: '12px',
                background: 'var(--card)',
                border: '1px solid var(--line)',
                color: 'var(--ink)'
              }}
            />
            <select
              id="marketFilter"
              aria-label="Filter by market"
              value={selectedMarket}
              onChange={(e) => setSelectedMarket(e.target.value)}
              style={{
                padding: '12px',
                background: 'var(--card)',
                border: '1px solid var(--line)',
                color: 'var(--ink)'
              }}
            >
              <option value="">All micro-markets</option>
              <option>Dwarka Expressway</option>
              <option>Golf Course Extension</option>
              <option>New Gurgaon</option>
              <option>Sector 54</option>
              <option>Sohna Road</option>
              <option>SPR Corridor</option>
            </select>
            <select
              id="statusFilter"
              aria-label="Filter by status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              style={{
                padding: '12px',
                background: 'var(--card)',
                border: '1px solid var(--line)',
                color: 'var(--ink)'
              }}
            >
              <option value="">All statuses</option>
              <option>Under construction</option>
              <option>Ready</option>
            </select>
          </div>

          {/* Project Grid */}
          <div className="grid3" id="projectGrid">
            {filteredProjects.slice(0, 6).map((proj, idx) => {
              const visualClass =
                idx % 3 === 1 ? 'projectvisual v2' : idx % 3 === 2 ? 'projectvisual v3' : 'projectvisual';

              return (
                <article
                  key={proj.id}
                  className="card project"
                  data-market={proj.marketName}
                  data-status={proj.status}
                  data-search={`${proj.name} ${proj.builderName} ${proj.marketName}`.toLowerCase()}
                >
                  <div className={visualClass} />
                  <div className="projectbody">
                    <span className="pill">{proj.status}</span>
                    <h3>
                      <Link href={`/listings/${proj.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {proj.name}
                      </Link>
                    </h3>
                    <div className="meta">
                      <span>{proj.marketName}</span>
                      <span>{proj.unitTypes}</span>
                    </div>
                    <div className="meta" style={{ marginTop: '10px' }}>
                      <span>Illustrative price</span>
                      <strong>₹{proj.pricePerSqFt.toLocaleString('en-IN')}/sq ft</strong>
                    </div>
                    <div className="scoreline">
                      <div>
                        <small style={{ color: 'var(--muted)' }}>NextMillion Score</small>
                        <br />
                        <strong>
                          {proj.score}
                          <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 400 }}> / 100</span>
                        </strong>
                      </div>
                      <span className="gradebadge">Grade {proj.grade}</span>
                    </div>
                    <p>
                      <b style={{ color: 'var(--ink)' }}>Sample base scenario:</b> {proj.scenarios.base}%/year
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn outline detail-btn"
                        onClick={() => openQuickView(proj.id)}
                      >
                        View details
                      </button>
                      <button
                        type="button"
                        className="btn gold"
                        onClick={() => openRequestModal(proj.name)}
                      >
                        Request report ↗
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex justify-between items-center flex-wrap gap-4">
            <Link href="/listings" className="textlink">
              Browse all {PROJECTS.length} monitored developments →
            </Link>
          </div>

          <p className="disclaimer mt-4">
            All project names, builders, prices, scores, grades, RERA references and appreciation scenarios on this demo are fictional sample data, not live recommendations. Replace them with verified, sourced records before launch. All appreciation figures, when published, are estimates based on stated assumptions, not guarantees or investment advice.
          </p>
        </div>
      </section>

      {/* 4. THE SIX-LAYER SCORE (ALT SECTION) */}
      <section className="section alt" id="score">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">The NextMillion Score</div>
              <h2>Six layers. One clearer picture.</h2>
            </div>
            <p>
              A score is a starting point for due diligence, not a substitute for it. Every published score will be traceable to evidence and a versioned methodology.
            </p>
          </div>

          <div className="sixgrid">
            <div className="layercard">
              <div className="symbol">⌂</div>
              <h3>Builder</h3>
              <p>Delivery record, execution and track record.</p>
            </div>
            <div className="layercard">
              <div className="symbol">₹</div>
              <h3>Price</h3>
              <p>Benchmarking and value context.</p>
            </div>
            <div className="layercard">
              <div className="symbol">✓</div>
              <h3>RERA</h3>
              <p>Registration, filings and compliance.</p>
            </div>
            <div className="layercard">
              <div className="symbol">⌖</div>
              <h3>Market</h3>
              <p>Supply, connectivity and fundamentals.</p>
            </div>
            <div className="layercard">
              <div className="symbol">↗</div>
              <h3>Investment</h3>
              <p>Scenarios, assumptions and risks.</p>
            </div>
            <div className="layercard">
              <div className="symbol">◎</div>
              <h3>Digital</h3>
              <p>Transparency and responsiveness.</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '25px' }}>
            <span className="tagline">Provisional framework — weightings require founder approval.</span>
            <Link className="textlink" href="/score">
              Read our methodology & test simulator →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PUBLIC LEADERBOARD */}
      <section className="section" id="leaderboard">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Public leaderboard</div>
            <h2 style={{ font: '600 42px/1.1 var(--font-fraunces)', letterSpacing: '-.04em' }}>
              A ranking you can question.
            </h2>
            <p style={{ color: 'var(--muted)', maxWidth: '440px', lineHeight: '1.6' }}>
              When the evidence is ready, compare builders using the same documented framework. We will not sell rank positions or hide uncertainty behind a single number.
            </p>
            <div style={{ marginTop: '20px' }}>
              <Link className="btn outline" href="/independence-policy">
                How independence works
              </Link>
            </div>
          </div>

          <div className="card" style={{ padding: '10px', overflow: 'auto' }}>
            <table className="leaderboard">
              <thead>
                <tr>
                  <th>Builder</th>
                  <th>Score</th>
                  <th>Grade</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {BUILDERS.map((b) => (
                  <tr key={b.id} className="hover:bg-[var(--soft)]/50 transition-colors">
                    <td>
                      <Link href={`/builders/${b.slug}`} className="hover:text-[var(--gold)]">
                        {b.name}
                      </Link>
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--bright)' }}>{b.score}</td>
                    <td>
                      <span className="gradebadge">Grade {b.grade}</span>
                    </td>
                    <td style={{ fontSize: '11px', color: 'var(--muted)' }}>Oct 2026</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. TOOLS SECTION (ALT SECTION) */}
      <section className="section alt" id="tools">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Tools for better decisions</div>
              <h2>Make the numbers make sense.</h2>
            </div>
            <p>
              Explore your own assumptions. Calculator outputs are mathematical scenarios, not a forecast of what a property will earn.
            </p>
          </div>

          <div className="toolgrid">
            {/* Tool 1: Calculator */}
            <div className="tool">
              <div className="eyebrow">Interactive tool</div>
              <h3>Appreciation calculator</h3>
              <p>Model conservative, base and optimistic annual growth rates over your holding period.</p>

              <div className="calculator">
                <label htmlFor="amount">Investment amount (₹)</label>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                />

                <label htmlFor="years">Holding period</label>
                <select
                  id="years"
                  value={calcYears}
                  onChange={(e) => setCalcYears(Number(e.target.value))}
                >
                  <option value={3}>3 years</option>
                  <option value={5}>5 years</option>
                  <option value={7}>7 years</option>
                  <option value={10}>10 years</option>
                </select>

                <div className="split" style={{ gap: '10px' }}>
                  <div>
                    <label htmlFor="low">Conservative rate (%)</label>
                    <input
                      id="low"
                      type="number"
                      value={calcLow}
                      step="0.5"
                      onChange={(e) => setCalcLow(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label htmlFor="base">Base rate (%)</label>
                    <input
                      id="base"
                      type="number"
                      value={calcBase}
                      step="0.5"
                      onChange={(e) => setCalcBase(Number(e.target.value))}
                    />
                  </div>
                </div>

                <label htmlFor="high">Optimistic rate (%)</label>
                <input
                  id="high"
                  type="number"
                  value={calcHigh}
                  step="0.5"
                  onChange={(e) => setCalcHigh(Number(e.target.value))}
                />

                <div className="resultgrid" id="calcResults">
                  <div className="result">
                    <small>Conservative</small>
                    <strong>{calculateScenario(calcLow)}</strong>
                    <small>Illustrative value</small>
                  </div>
                  <div className="result">
                    <small>Base</small>
                    <strong>{calculateScenario(calcBase)}</strong>
                    <small>Illustrative value</small>
                  </div>
                  <div className="result">
                    <small>Optimistic</small>
                    <strong>{calculateScenario(calcHigh)}</strong>
                    <small>Illustrative value</small>
                  </div>
                </div>

                <p className="disclaimer mt-3">
                  Calculated as investment × (1 + annual rate)<sup>years</sup>. Excludes taxes, fees, financing and inflation.
                </p>
              </div>
            </div>

            {/* Tool 2: Compare */}
            <div className="tool flex flex-col justify-between">
              <div>
                <div className="eyebrow">Compare with context</div>
                <h3>Compare projects</h3>
                <p>
                  Our side-by-side comparison brings project facts, score layers, RERA status, price context and assumptions together.
                </p>
                <div style={{ border: '1px dashed var(--line)', padding: '22px', marginTop: '20px' }}>
                  <div className="eyebrow">Comparison workspace</div>
                  <p style={{ marginBottom: '18px', color: 'var(--muted)', fontSize: '13px' }}>
                    Select projects to compare their 6-layer scores and scenarios side by side. Saved comparisons are shareable and print-friendly.
                  </p>
                  <Link href="/tools/compare" className="btn outline">
                    Open Comparison Table →
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--line)] mt-6">
                <button
                  className="btn gold w-full"
                  onClick={() => openRequestModal()}
                >
                  Request a property report first ↗
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MAGAZINE JOURNAL */}
      <section className="section" id="magazine">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">The NextMillion journal</div>
              <h2>Understand the market, not the hype.</h2>
            </div>
            <p>
              Research notes, buyer explainers and quarterly market perspectives — grounded in sources, clear about limitations.
            </p>
          </div>

          <div className="magazine">
            <article className="issue">
              <div className="cover">
                <small>NEXTMILLION / JOURNAL</small>
                <b>THE<br />BUYER&apos;S<br />BRIEF</b>
                <small>ISSUE 01 · PREVIEW</small>
              </div>
              <div className="issuebody flex flex-col justify-between">
                <div>
                  <span className="pill">Coming soon</span>
                  <h3>Questions to ask before booking a home</h3>
                  <p>A practical checklist for checking a project’s paperwork, delivery promises and total cost.</p>
                </div>
                <Link href="/sample-report" className="textlink mt-4">
                  Explore the sample report →
                </Link>
              </div>
            </article>

            <article className="issue">
              <div className="cover" style={{ background: 'linear-gradient(155deg, #17221c, #3d5a46)' }}>
                <small>NEXTMILLION / FIELD NOTES</small>
                <b>BEYOND<br />THE<br />BROCHURE</b>
                <small>GURGAON · PREVIEW</small>
              </div>
              <div className="issuebody flex flex-col justify-between">
                <div>
                  <span className="pill">Research series</span>
                  <h3>What a price per square foot doesn’t tell you</h3>
                  <p>Learn which assumptions, exclusions and comparisons deserve a closer look.</p>
                </div>
                <Link href="/magazine" className="textlink mt-4">
                  Read article in magazine archive →
                </Link>
              </div>
            </article>
          </div>

          <div className="mt-6 flex justify-between items-center flex-wrap gap-4">
            <Link href="/magazine" className="textlink">
              Explore full magazine archive &amp; quarterly dispatches →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. SAMPLE REPORT (ALT SECTION) */}
      <section className="section alt" id="sample">
        <div className="wrap split">
          <div>
            <div className="eyebrow">See how we think</div>
            <h2 style={{ font: '600 42px/1.1 var(--font-fraunces)', letterSpacing: '-.04em' }}>
              Evidence first.<br />Always.
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: '1.6', marginBottom: '24px' }}>
              A real sample report will show the source behind each material fact, when it was checked, the assumptions behind each scenario and the risks that still need attention.
            </p>
            <button className="btn gold" onClick={() => openRequestModal()}>
              <span>Request your free Report Lite</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="card">
            <div className="eyebrow">Report structure preview</div>
            <h3>Inside a Builder Report Card</h3>
            <ul style={{ paddingLeft: '19px', color: 'var(--muted)', fontSize: '13px', lineHeight: 2 }}>
              <li>Project and developer snapshot</li>
              <li>Six-layer score breakdown</li>
              <li>RERA and delivery evidence</li>
              <li>Price benchmark and source dates</li>
              <li>Conservative, base and optimistic scenarios</li>
              <li>Risk flags and open questions</li>
              <li>Evidence list and methodology version</li>
            </ul>
            <p className="disclaimer mt-4">
              A verified sample PDF must be supplied before launch. This structure preview is not a completed report.
            </p>
          </div>
        </div>
      </section>

      {/* 9. INDEPENDENCE POLICY */}
      <section className="section" id="independence">
        <div className="wrap split">
          <div className="darkpanel">
            <div className="eyebrow" style={{ color: '#e3bb4d' }}>Our independence policy</div>
            <h2>Trust can’t be bought.</h2>
            <p>
              Developer marketing services and research ratings operate behind a strict wall. A commercial relationship never changes a score, ranking or research conclusion.
            </p>
            <div style={{ marginTop: '24px' }}>
              <button className="btn gold" onClick={() => openRequestModal()}>
                Ask for a report ↗
              </button>
            </div>
          </div>

          <div>
            <div className="eyebrow">What we commit to</div>
            <h2 style={{ font: '600 35px/1.15 var(--font-fraunces)', margin: '10px 0 20px' }}>
              Clear sources. Honest uncertainty. Accountable corrections.
            </h2>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>Evidence for material claims</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Published facts should carry a source and an as-of date.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>No paid placement</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Advertising and developer services do not influence ratings.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>Right of reply</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Builders can flag factual errors and request a correction review.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>Projections are scenarios</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Ranges, assumptions and limitations will be visible — never promises.
              </p>
            </div>
            <div style={{ marginTop: '16px' }}>
              <Link href="/independence-policy" className="textlink">
                Read our full four-pillar independence covenant &amp; right of reply protocol →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA SECTION */}
      <section className="cta">
        <div className="wrap ctain">
          <div>
            <div className="eyebrow" style={{ color: '#e3bb4d' }}>Your next decision deserves better research</div>
            <h2>Before you book the home, know what you’re buying.</h2>
            <p>
              Start with a free Report Lite. We’ll make the process clear and keep you informed about the next steps.
            </p>
          </div>
          <button className="btn gold" onClick={() => openRequestModal()}>
            <span>Get your free report</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}
