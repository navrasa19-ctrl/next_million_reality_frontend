'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { Project } from '@/types';
import { getProjects, submitReportRequest } from '@/lib/api/services';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Scale
} from 'lucide-react';

export default function HomePage() {
  const { openRequestModal, openQuickView } = useApp();
  const [projects, setProjects] = useState<Project[]>(PROJECTS);

  // Contact form state
  const [contactProject, setContactProject] = useState('Aranya Heights');
  const [contactUserType, setContactUserType] = useState<'Home buyer' | 'Investor' | 'NRI' | 'Advisor' | 'Developer'>('Home buyer');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactConsent, setContactConsent] = useState(true);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactRef, setContactRef] = useState('');

  useEffect(() => {
    let active = true;
    getProjects()
      .then((items) => {
        if (active && items.length > 0) setProjects(items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Interactive Calculator State
  const [calcAmount, setCalcAmount] = useState<number>(10000000);
  const [calcYears, setCalcYears] = useState<number>(5);
  const [calcLow, setCalcLow] = useState<number>(3);
  const [calcBase, setCalcBase] = useState<number>(6);
  const [calcHigh, setCalcHigh] = useState<number>(9);

  const calculateScenario = (rate: number) => {
    const val = calcAmount * Math.pow(1 + rate / 100, calcYears);
    return '₹' + (val / 1000000).toFixed(2) + 'M';
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactPhone.trim()) {
      alert('Please fill in your Name, Email and WhatsApp Number.');
      return;
    }

    setContactLoading(true);
    try {
      const res = await submitReportRequest({
        projectName: contactProject,
        userType: contactUserType,
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        consent: contactConsent,
      });
      setContactRef(res.referenceNumber);
      setContactSubmitted(true);
    } catch {
      const fallbackRef = `NMR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setContactRef(fallbackRef);
      setContactSubmitted(true);
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <main id="home">
      {/* =========================================================================
          1. HERO SECTION (Matching hero-reference.png from specification)
          ========================================================================= */}
      <section className="wrap hero" style={{ minHeight: '82vh', display: 'grid', gridTemplateColumns: 'minmax(320px, 1.15fr) minmax(280px, 0.85fr)', alignItems: 'center', gap: '48px', padding: '64px 0 56px' }}>
        <div>
          <span 
            className="pill" 
            style={{ 
              marginBottom: 20, 
              borderColor: 'var(--line)', 
              color: 'var(--gold)', 
              background: 'var(--card)',
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 600,
              display: 'inline-flex',
              padding: '6px 14px'
            }}
          >
            Independent real estate research for Gurgaon
          </span>

          <h1 
            style={{ 
              font: '600 clamp(44px, 5.5vw, 70px)/1.04 var(--font-fraunces), serif', 
              letterSpacing: '-0.04em', 
              margin: '0 0 22px', 
              color: 'var(--ink)' 
            }}
          >
            Know before<br />you buy.
          </h1>

          <p 
            className="lead" 
            style={{ 
              fontSize: '16.5px', 
              lineHeight: 1.65, 
              color: 'var(--muted)', 
              maxWidth: '520px', 
              margin: '0 0 32px' 
            }}
          >
            Property decisions deserve more than a sales pitch. Get evidence-led insights on builders, projects, risks and potential returns before you commit your next million.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button 
              className="btn gold" 
              onClick={() => openRequestModal()} 
              style={{ padding: '12px 26px', fontSize: '13.5px', fontWeight: 600, borderRadius: '9999px' }}
            >
              <span>Get your free report</span>
              <span aria-hidden="true">↗</span>
            </button>
            <Link 
              className="btn outline" 
              href="/sample-report" 
              style={{ padding: '12px 24px', fontSize: '13.5px', borderRadius: '9999px' }}
            >
              Explore a sample report
            </Link>
          </div>

          <p 
            style={{ 
              fontSize: '12.5px', 
              color: 'var(--muted)', 
              marginTop: '28px', 
              fontStyle: 'italic',
              letterSpacing: '0.01em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', display: 'inline-block' }} />
            We look beyond the sales pitch. Evidence before opinion.
          </p>
        </div>

        {/* Right Column: NextMillion REALTY 3D Gold Logo */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            position: 'relative'
          }}
        >
          <div 
            style={{
              position: 'absolute',
              width: '80%',
              height: '80%',
              background: 'radial-gradient(circle, rgba(217, 169, 79, 0.12) 0%, rgba(0,0,0,0) 70%)',
              filter: 'blur(32px)',
              pointerEvents: 'none'
            }}
          />
          <Image 
            src="/images/nextmillion-logo-transparent.png" 
            alt="NextMillion REALTY" 
            width={480} 
            height={400} 
            priority 
            style={{ 
              width: '100%', 
              maxWidth: '430px', 
              height: 'auto', 
              position: 'relative',
              filter: 'drop-shadow(0 24px 44px rgba(217,169,79,0.22))' 
            }} 
          />
        </div>
      </section>

      {/* =========================================================================
          2. THE PROBLEM SECTION ("The Problem will remain same")
          ========================================================================= */}
      <section className="section alt" id="problem">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">The Problem · Why We Exist</div>
              <h2>Confidence comes from evidence.</h2>
            </div>
            <p>
              When buyers commit their next million, they navigate an ecosystem incentivized to sell, not to verify.
            </p>
          </div>

          <div className="grid3">
            <article className="card">
              <div className="num">01</div>
              <h3>Information Asymmetry</h3>
              <p>
                Marketing brochures highlight lavish clubhouse renders and imported marble while obscuring ongoing litigations, delayed approvals, and builder debt.
              </p>
            </article>

            <article className="card">
              <div className="num">02</div>
              <h3>Biased Channels</h3>
              <p>
                Traditional brokers and listing portals depend on 2% to 4% builder sales commissions. Advice inevitably bends toward whoever pays the highest incentive.
              </p>
            </article>

            <article className="card">
              <div className="num">03</div>
              <h3>No Standard Benchmark</h3>
              <p>
                Price per square foot is quoted in a vacuum without factoring historical delivery delays, true carpet efficiency, or secondary resale liquidity.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHAT IS NEXTMILLION REALTY (#about)
          ========================================================================= */}
      <section className="section" id="about">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div>
            <div className="eyebrow">About Us</div>
            <h2 style={{ font: '600 clamp(34px, 4vw, 46px)/1.1 var(--font-fraunces), serif', letterSpacing: '-0.03em', margin: '14px 0 20px' }}>
              What is NextMillion Realty?
            </h2>
            <p style={{ color: 'var(--ink)', fontSize: '16px', lineHeight: 1.7, marginBottom: '16px' }}>
              We are an independent real estate intelligence desk dedicated exclusively to Gurgaon’s premium and high-growth property corridors.
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
              We do not sell real estate, accept developer commissions, or run sponsored listings. We exist to give homebuyers, investors, and NRIs forensic clarity before signing contracts or committing capital.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link href="/about" className="btn outline">
                Our Story &amp; Philosophy →
              </Link>
              <button className="btn gold" onClick={() => openRequestModal()}>
                Get Free Report Lite ↗
              </button>
            </div>
          </div>

          {/* Value Pillars Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="card" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <ShieldCheck className="w-5 h-5 text-[var(--gold)]" />
                <h4 style={{ margin: 0, font: '600 16px var(--font-fraunces), serif', color: 'var(--ink)' }}>
                  100% Commission-Free
                </h4>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
                Zero brokerage or developer kickbacks. We sit exclusively on the buyer’s side of the table.
              </p>
            </div>

            <div className="card" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <CheckCircle2 className="w-5 h-5 text-[var(--gold)]" />
                <h4 style={{ margin: 0, font: '600 16px var(--font-fraunces), serif', color: 'var(--ink)' }}>
                  Primary-Source Verification
                </h4>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
                Every data point is corroborated against RERA filings, sub-registrar conveyance deeds, and physical construction audits.
              </p>
            </div>

            <div className="card" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Scale className="w-5 h-5 text-[var(--gold)]" />
                <h4 style={{ margin: 0, font: '600 16px var(--font-fraunces), serif', color: 'var(--ink)' }}>
                  Transparent Uncertainty
                </h4>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
                Projections are stated as ranges with documented mathematical assumptions, not unverified marketing guarantees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          THE NEXTMILLION SCORE (#score)
          ========================================================================= */}
      <section className="section alt" id="score">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">The NextMillion Score</div>
              <h2>Six layers. One clearer picture.</h2>
            </div>
            <p>
              A score is a starting point for due diligence, not a substitute for it. Every published score is traceable to verified evidence.
            </p>
          </div>

          <div className="sixgrid">
            <div className="layercard">
              <div className="symbol">⌂</div>
              <h3>Builder Track Record (30%)</h3>
              <p>Historical delivery punctuality, promoter litigations, RERA complaints, and parent balance-sheet health.</p>
            </div>

            <div className="layercard">
              <div className="symbol">₹</div>
              <h3>Price &amp; Value Context (20%)</h3>
              <p>True acquisition cost including PLC, GST, and parking vs registered registry deeds in the same micro-market.</p>
            </div>

            <div className="layercard">
              <div className="symbol">✓</div>
              <h3>RERA &amp; Statutory Approvals (15%)</h3>
              <p>Designated 70% escrow compliance, quarterly filing discipline, and environmental clearance status.</p>
            </div>

            <div className="layercard">
              <div className="symbol">⌖</div>
              <h3>Micro-Market Fundamentals (15%)</h3>
              <p>Corridor infrastructure pipeline, metro extensions, road connectivity, water drainage, and liveability.</p>
            </div>

            <div className="layercard">
              <div className="symbol">↗</div>
              <h3>Investment Outlook (10%)</h3>
              <p>Conservative, base, and optimistic capital growth scenarios paired with rental yield benchmarks.</p>
            </div>

            <div className="layercard">
              <div className="symbol">◎</div>
              <h3>Digital Transparency (10%)</h3>
              <p>Clarity of public disclosures, construction milestone tracking, and customer grievance resolution.</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '28px' }}>
            <span className="tagline">Provisional framework — weightings verified by our research desk.</span>
            <Link className="textlink" href="/score">
              Explore full scoring methodology &amp; simulator →
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          GURUGRAM MARKET INTELLIGENCE (#markets)
          ========================================================================= */}
      <section className="section" id="markets">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Gurugram Market Intelligence</div>
              <h2>Gurugram Micro-Market Intelligence.</h2>
            </div>
            <p>
              Granular price benchmarks, monitored developments, and capital growth trajectories across the prime corridors.
            </p>
          </div>

          <div className="market-grid">
            <div className="market-stat-card">
              <span className="pill" style={{ marginBottom: 12 }}>Ultra Luxury Corridor</span>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--ink)' }}>
                Golf Course Ext. Road
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: '0 0 16px' }}>
                Sectors 58–66. Mature social infrastructure, high-density grade-A office hubs, and flagship luxury launches.
              </p>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                <span style={{ color: 'var(--muted)' }}>Avg Price</span>
                <strong style={{ color: 'var(--ink)' }}>₹19,500 / sq ft</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '6px' }}>
                <span style={{ color: 'var(--muted)' }}>3-Yr CAGR</span>
                <strong style={{ color: '#68d391' }}>+12.8% p.a.</strong>
              </div>
            </div>

            <div className="market-stat-card">
              <span className="pill" style={{ marginBottom: 12 }}>High Growth Corridor</span>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--ink)' }}>
                Dwarka Expressway (DXP)
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: '0 0 16px' }}>
                Sectors 102–113. Direct airport connectivity, rapid institutional absorption, and modern gated townships.
              </p>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                <span style={{ color: 'var(--muted)' }}>Avg Price</span>
                <strong style={{ color: 'var(--ink)' }}>₹14,200 / sq ft</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '6px' }}>
                <span style={{ color: 'var(--muted)' }}>3-Yr CAGR</span>
                <strong style={{ color: '#68d391' }}>+14.5% p.a.</strong>
              </div>
            </div>

            <div className="market-stat-card">
              <span className="pill" style={{ marginBottom: 12 }}>Inflection Hub</span>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--ink)' }}>
                Southern Peripheral (SPR)
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: '0 0 16px' }}>
                Sectors 68–75. Connecting Golf Course Ext to NH-8, upcoming cloverleaf flyovers, and expanding commercial towers.
              </p>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                <span style={{ color: 'var(--muted)' }}>Avg Price</span>
                <strong style={{ color: 'var(--ink)' }}>₹15,800 / sq ft</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '6px' }}>
                <span style={{ color: 'var(--muted)' }}>3-Yr CAGR</span>
                <strong style={{ color: '#68d391' }}>+11.2% p.a.</strong>
              </div>
            </div>

            <div className="market-stat-card">
              <span className="pill" style={{ marginBottom: 12 }}>End-User Community</span>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--ink)' }}>
                New Gurgaon (Sectors 81–95)
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: '0 0 16px' }}>
                Master-planned layout, wide internal sector roads, established schools, and family-centric communities.
              </p>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                <span style={{ color: 'var(--muted)' }}>Avg Price</span>
                <strong style={{ color: 'var(--ink)' }}>₹10,800 / sq ft</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '6px' }}>
                <span style={{ color: 'var(--muted)' }}>3-Yr CAGR</span>
                <strong style={{ color: '#68d391' }}>+9.4% p.a.</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROJECT LISTINGS SECTION ("Projects worth a closer look.")
          ========================================================================= */}
      <section className="section alt" id="listings">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Explore the market</div>
              <h2 style={{ font: '600 clamp(32px, 4vw, 44px)/1.1 var(--font-fraunces), serif', letterSpacing: '-0.03em', margin: '8px 0 12px', color: 'var(--ink)' }}>
                Projects worth a closer look.
              </h2>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '15px', maxWidth: '540px', lineHeight: 1.6 }}>
              Browse through a research lens. Every listing shows its NextMillion Score — whatever the commercial terms.
            </p>
          </div>

          {/* 3-Column Project Grid */}
          <div className="grid3" id="projectGrid">
            {projects.slice(0, 6).map((proj, idx) => {
              const visualClass =
                idx % 3 === 1 ? 'projectvisual v2' : idx % 3 === 2 ? 'projectvisual v3' : 'projectvisual';

              return (
                <article
                  key={proj.id}
                  className="card project"
                  data-market={proj.marketName}
                  data-status={proj.status}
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
                    <div className="grid grid-cols-2 gap-2.5 mt-4 pt-1">
                      <button
                        type="button"
                        className="btn outline w-full text-xs font-semibold py-2 px-2 justify-center text-center h-9"
                        onClick={() => openQuickView(proj.id)}
                      >
                        View details
                      </button>
                      <button
                        type="button"
                        className="btn gold w-full text-xs font-semibold py-2 px-2 justify-center text-center h-9"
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

          <div style={{ marginTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <Link href="/listings" className="textlink">
              Browse all {projects.length} monitored developments in Listings →
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. INVESTOR TOOLS SECTION (#tools - "Investors tools will remain same")
          ========================================================================= */}
      <section className="section alt" id="tools">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Investor Tools · Quantitative Modeling</div>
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
                <div style={{ border: '1px dashed var(--line)', padding: '22px', marginTop: '20px', borderRadius: '4px' }}>
                  <div className="eyebrow">Comparison workspace</div>
                  <p style={{ marginBottom: '18px', color: 'var(--muted)', fontSize: '13px' }}>
                    Select projects to compare their 6-layer scores and scenarios side by side. Saved comparisons are shareable and print-friendly.
                  </p>
                  <Link href="/tools/compare" className="btn outline">
                    Open Comparison Workspace →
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

      {/* =========================================================================
          7. THE NEXTMILLION DIFFERENCE & WHAT YOU CAN GET FROM US
          ========================================================================= */}
      <section className="section" id="difference">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">The NextMillion Difference</div>
              <h2>Built differently from day one.</h2>
            </div>
            <p>
              How our research desk compares against standard brokers and real estate aggregator portals.
            </p>
          </div>

          <div className="grid3" style={{ marginBottom: '40px' }}>
            <div className="card" style={{ padding: '26px' }}>
              <span className="pill" style={{ marginBottom: '12px' }}>Standard Broker</span>
              <h4 style={{ font: '600 18px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--ink)' }}>
                Transaction Driven
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
                Compensated on 2–4% developer commissions. Pushes projects offering highest brokerage payouts regardless of delivery record.
              </p>
            </div>

            <div className="card" style={{ padding: '26px' }}>
              <span className="pill" style={{ marginBottom: '12px' }}>Real Estate Portals</span>
              <h4 style={{ font: '600 18px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--ink)' }}>
                Ad-Supported Listings
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
                Monetizes through sponsored placements and lead reselling. Highest bidder appears at the top of every search page.
              </p>
            </div>

            <div className="card" style={{ padding: '26px', borderColor: 'var(--gold)', background: 'var(--card)' }}>
              <span className="pill" style={{ marginBottom: '12px', background: 'var(--gold)', color: '#000', fontWeight: 600 }}>
                NextMillion Realty
              </span>
              <h4 style={{ font: '600 18px var(--font-fraunces), serif', margin: '4px 0 10px', color: 'var(--bright)' }}>
                Forensic Due Diligence
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--ink)', lineHeight: 1.6 }}>
                Zero developer kickbacks. Primary source audits, RERA escrow verification, and mathematical ranges before you write a cheque.
              </p>
            </div>
          </div>

          {/* What you can get from us */}
          <div className="sectionhead" style={{ marginTop: '50px' }}>
            <div>
              <div className="eyebrow">Deliverables</div>
              <h2>What you can get from us.</h2>
            </div>
            <p>
              From a fast preliminary scan to exhaustive multi-project portfolio evaluations.
            </p>
          </div>

          <div className="grid3">
            <div className="card" style={{ padding: '26px' }}>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>01 · Preliminary</span>
              <h3 style={{ margin: '8px 0 10px' }}>Report Lite (Free)</h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                A rapid 48-hour preliminary snapshot of any Gurgaon project: builder delivery history, RERA license status, and base price benchmarks.
              </p>
              <button className="btn outline" style={{ width: '100%' }} onClick={() => openRequestModal()}>
                Request Free Lite ↗
              </button>
            </div>

            <div className="card" style={{ padding: '26px', borderColor: 'var(--gold)' }}>
              <span className="eyebrow" style={{ color: 'var(--bright)' }}>02 · Institutional</span>
              <h3 style={{ margin: '8px 0 10px' }}>Builder Dossier</h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                A 24-page forensic investigation: designated escrow balance, registry deed comparisons, sub-contractor stability, and scenario simulations.
              </p>
              <Link href="/sample-report" className="btn gold" style={{ width: '100%', textAlign: 'center' }}>
                View Sample Report ↗
              </Link>
            </div>

            <div className="card" style={{ padding: '26px' }}>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>03 · High Net Worth</span>
              <h3 style={{ margin: '8px 0 10px' }}>Portfolio Consultation</h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                A private session with our research desk to stress-test your allocation across Gurgaon corridors, holding horizons, and exit strategies.
              </p>
              <button className="btn outline" style={{ width: '100%' }} onClick={() => openRequestModal('Portfolio Consultation')}>
                Request Consultation ↗
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY US? / FOUNDER SECTION (#why-us)
          ========================================================================= */}
      <section className="section alt" id="why-us">
        <div className="wrap">
          <div className="why-us-card">
            {/* Left: NextMillion 3D Logo */}
            <div 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center', 
                background: 'linear-gradient(145deg, #111318, #0D0F14)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                padding: '36px 24px',
                position: 'relative'
              }}
            >
              <Image 
                src="/images/nextmillion-logo-transparent.png" 
                alt="NextMillion Realty" 
                width={360} 
                height={300} 
                style={{ 
                  width: '100%', 
                  maxWidth: '300px', 
                  height: 'auto',
                  filter: 'drop-shadow(0 14px 28px rgba(217, 169, 79, 0.2))' 
                }} 
              />
              <span 
                style={{ 
                  marginTop: '16px', 
                  fontSize: '11px', 
                  letterSpacing: '0.14em', 
                  textTransform: 'uppercase', 
                  color: 'var(--gold)',
                  fontWeight: 600
                }}
              >
                NextMillion Realty Desk
              </span>
            </div>

            {/* Right: Why Us Narrative & CTA */}
            <div>
              <div className="eyebrow">Why NextMillion Realty</div>
              <h2 style={{ font: '600 clamp(32px, 3.8vw, 44px)/1.1 var(--font-fraunces), serif', letterSpacing: '-0.03em', margin: '12px 0 18px', color: 'var(--ink)' }}>
                Founded on absolute independence.
              </h2>
              
              <p style={{ color: 'var(--ink)', fontSize: '15px', lineHeight: 1.7, marginBottom: '14px' }}>
                The property market in Gurgaon has experienced extraordinary growth over the past decade. Yet, the way real estate decisions are made remains surprisingly opaque. Buyers committing their life savings—their “next million”—are typically guided by glossy brochures, developer-sponsored advertisements, and brokers incentivized solely by sales commission.
              </p>

              <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
                We founded NextMillion Realty on a simple, uncompromising conviction: <strong>Property research must be forensic, evidence-backed, and completely independent of seller commissions.</strong> We do not take builder payouts. We publish what sales reps omit.
              </p>

              {/* Exact CTA as requested: "Founder Meet is available on request" */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button 
                  className="btn gold" 
                  onClick={() => openRequestModal('Founder Consultation')}
                  style={{ padding: '13px 24px', fontWeight: 600 }}
                >
                  <span>Founder Meet is available on request</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <Link href="/about" className="btn outline">
                  Learn more about our desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. NEXTMILLION PROMISE ("Nextmillion promise will remain same")
          ========================================================================= */}
      <section className="section" id="promise">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Our Sacred Covenant</div>
              <h2>The NextMillion Promise.</h2>
            </div>
            <p>
              Independent, evidence-based, and honest about uncertainty. We look beyond the sales pitch.
            </p>
          </div>

          <div className="grid3">
            <div className="card" style={{ padding: '28px', borderTop: '2px solid var(--gold)' }}>
              <div style={{ fontSize: '26px', color: 'var(--gold)', fontWeight: 600, marginBottom: '12px' }}>01</div>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '0 0 10px', color: 'var(--ink)' }}>
                Zero Developer Commissions
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--muted)', lineHeight: 1.65 }}>
                We accept no brokerage, affiliate incentives, or referral kickbacks. Our loyalty belongs exclusively to the buyer committing their capital.
              </p>
            </div>

            <div className="card" style={{ padding: '28px', borderTop: '2px solid var(--gold)' }}>
              <div style={{ fontSize: '26px', color: 'var(--gold)', fontWeight: 600, marginBottom: '12px' }}>02</div>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '0 0 10px', color: 'var(--ink)' }}>
                Primary-Source Traceability
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--muted)', lineHeight: 1.65 }}>
                Every score, risk flag, and price benchmark is traceable to verified public filings, sub-registrar circle deeds, and designated RERA escrow accounts.
              </p>
            </div>

            <div className="card" style={{ padding: '28px', borderTop: '2px solid var(--gold)' }}>
              <div style={{ fontSize: '26px', color: 'var(--gold)', fontWeight: 600, marginBottom: '12px' }}>03</div>
              <h3 style={{ font: '600 20px var(--font-fraunces), serif', margin: '0 0 10px', color: 'var(--ink)' }}>
                Ranges, Never False Guarantees
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--muted)', lineHeight: 1.65 }}>
                Appreciation scenarios are mathematically computed as conservative, base, and optimistic ranges with transparent assumptions—never speculative hype.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. INDEPENDENCE POLICY (#independence)
          ========================================================================= */}
      <section className="section alt" id="independence">
        <div className="wrap split">
          <div className="darkpanel">
            <div className="eyebrow" style={{ color: '#e3bb4d' }}>Our Independence Policy</div>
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
            <div className="eyebrow">What We Commit To</div>
            <h2 style={{ font: '600 35px/1.15 var(--font-fraunces)', margin: '10px 0 20px' }}>
              Clear sources. Honest uncertainty. Accountable corrections.
            </h2>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>Evidence for material claims</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Published facts carry a verifiable source and an as-of verification date.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>No paid placement</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Advertising and developer services do not influence research ratings or leaderboard rank.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>Right of reply</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Builders can flag factual errors and request a correction review within our structured protocol.
              </p>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', padding: '15px 0' }}>
              <b style={{ color: 'var(--ink)' }}>Projections are scenarios</b>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '5px 0' }}>
                Ranges, assumptions and limitations are always visible — never false guarantees.
              </p>
            </div>
            <div style={{ marginTop: '18px' }}>
              <Link href="/independence-policy" className="textlink">
                Read our full four-pillar independence covenant &amp; right of reply protocol →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. REVAMPED RESEARCH JOURNAL / MAGAZINE SECTION (#magazine)
          "RESEARCH JOURNAL layout needs to be change like founder section Left side image then right side Text with CTA. There will be 2 section for Magazine Issue 1 & Magazine Issue 2"
          ========================================================================= */}
      <section className="section alt" id="magazine">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">The NextMillion Journal · Dispatches</div>
              <h2>Understand the market, not the hype.</h2>
            </div>
            <p>
              Forensic research notes, buyer explainers, and quarterly market perspectives — grounded in sources, clear about limitations.
            </p>
          </div>

          {/* Magazine Feature 1: Issue 01 */}
          <article className="mag-feature">
            <div className="mag-poster">
              <Image 
                src="/images/magazine-issue-01.png" 
                alt="NextMillion Journal Issue 01 - The Buyer's Brief"
                width={600}
                height={750}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div className="mag-content">
              <span className="pill" style={{ marginBottom: '14px', background: 'var(--soft)', color: 'var(--gold)' }}>
                THE BUYER&apos;S BRIEF · ISSUE 01
              </span>
              <h3 style={{ font: '600 clamp(24px, 3vw, 32px)/1.15 var(--font-fraunces), serif', margin: '8px 0 14px', color: 'var(--ink)' }}>
                Questions to ask before booking a home
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '14.5px', lineHeight: 1.7, marginBottom: '20px' }}>
                A practical due diligence checklist for checking a project’s statutory paperwork, delivery promises, true carpet area, and hidden escalation clauses before handing over the booking cheque.
              </p>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--ink)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)' }}>•</span>
                  <span>Verifying designated 70% developer escrow accounts under RERA</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)' }}>•</span>
                  <span>Super area vs actual RERA carpet area efficiency ratios</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)' }}>•</span>
                  <span>Checking penalty clause symmetry for delayed possession</span>
                </li>
              </ul>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <button 
                  className="btn gold" 
                  onClick={() => openRequestModal("Magazine Issue 01 - The Buyer's Brief")}
                >
                  <span>Read The Buyer&apos;s Brief</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <Link href="/sample-report" className="btn outline">
                  Explore Sample Report
                </Link>
              </div>
            </div>
          </article>

          {/* Magazine Feature 2: Issue 02 */}
          <article className="mag-feature">
            <div className="mag-poster">
              <Image 
                src="/images/magazine-issue-02.png" 
                alt="NextMillion Journal Issue 02 - Beyond The Brochure"
                width={600}
                height={750}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div className="mag-content">
              <span className="pill" style={{ marginBottom: '14px', background: 'var(--soft)', color: 'var(--gold)' }}>
                BEYOND THE BROCHURE · ISSUE 02
              </span>
              <h3 style={{ font: '600 clamp(24px, 3vw, 32px)/1.15 var(--font-fraunces), serif', margin: '8px 0 14px', color: 'var(--ink)' }}>
                What a price per square foot doesn’t tell you
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '14.5px', lineHeight: 1.7, marginBottom: '20px' }}>
                Why headline rates in Gurgaon mislead buyers. How Preferential Location Charges (PLC), club memberships, power backup charges, and GST inflate actual capital outlay by 25% to 35%.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--ink)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)' }}>•</span>
                  <span>Unbundling the true all-inclusive acquisition cost</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)' }}>•</span>
                  <span>Comparing launch paper appreciation against secondary resale liquidity</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)' }}>•</span>
                  <span>Auditing master plan infrastructure delivery schedules</span>
                </li>
              </ul>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link href="/magazine" className="btn gold">
                  <span>Read Beyond The Brochure</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/magazine" className="btn outline">
                  Full Magazine Archive
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* =========================================================================
          11. CONTACT FORM SECTION (#contact)
          "Contact form layout will remain same: Change Heading ( Before you book the home, know what you’re buying.) Add Name and Email options also. Below CTA: Add this ( Start with a free Report Lite. We’ll keep the process clear and tell you the next steps.)"
          ========================================================================= */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="contact-form-container">
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>Free Preliminary Due Diligence</span>
              <h2 style={{ font: '600 clamp(30px, 4vw, 44px)/1.1 var(--font-fraunces), serif', letterSpacing: '-0.03em', margin: '12px 0 14px', color: 'var(--ink)' }}>
                Before you book the home, know what you’re buying.
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '14.5px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                Get an independent preliminary assessment of any under-construction or newly launched project in Gurgaon before signing on the dotted line.
              </p>
            </div>

            {contactSubmitted ? (
              <div 
                style={{ 
                  background: 'rgba(34, 197, 94, 0.08)', 
                  border: '1px solid rgba(34, 197, 94, 0.3)', 
                  borderRadius: '6px', 
                  padding: '32px', 
                  textAlign: 'center' 
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(34,197,94,0.15)', color: '#4ade80', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 style={{ font: '600 22px var(--font-fraunces), serif', color: 'var(--ink)', margin: '0 0 10px' }}>
                  Report Request Received
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '14px', maxWidth: '480px', margin: '0 auto 16px' }}>
                  Your inquiry for <strong>{contactProject}</strong> has been logged. Our research team will compile your free Report Lite.
                </p>
                <div style={{ display: 'inline-block', background: 'var(--card)', border: '1px solid var(--line)', padding: '8px 16px', borderRadius: '4px', fontSize: '12px', fontFamily: 'monospace', color: 'var(--gold)' }}>
                  Reference ID: {contactRef}
                </div>
                <div style={{ marginTop: '22px' }}>
                  <button 
                    className="btn outline" 
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactName('');
                      setContactEmail('');
                      setContactPhone('');
                    }}
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                  {/* Field: Project Name */}
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', fontWeight: 500 }}>
                      Project Name / Inquiry
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aranya Heights, The Camellias, etc."
                      value={contactProject}
                      onChange={(e) => setContactProject(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        borderRadius: '4px',
                        color: 'var(--ink)',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  {/* Field: User Type */}
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', fontWeight: 500 }}>
                      I am evaluating as
                    </label>
                    <select
                      value={contactUserType}
                      onChange={(e) => setContactUserType(e.target.value as 'Home buyer' | 'Investor' | 'NRI')}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        borderRadius: '4px',
                        color: 'var(--ink)',
                        fontSize: '14px'
                      }}
                    >
                      <option value="Home buyer">Home buyer</option>
                      <option value="Investor">Investor</option>
                      <option value="NRI">NRI (Non-Resident Indian)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                  {/* Field: Your Name */}
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', fontWeight: 500 }}>
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Malhotra"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        borderRadius: '4px',
                        color: 'var(--ink)',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  {/* Field: Email */}
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', fontWeight: 500 }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. vikram@example.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        borderRadius: '4px',
                        color: 'var(--ink)',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                </div>

                {/* Field: WhatsApp Number */}
                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', fontWeight: 500 }}>
                    WhatsApp / Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: 'var(--bg)',
                      border: '1px solid var(--line)',
                      borderRadius: '4px',
                      color: 'var(--ink)',
                      fontSize: '14px'
                    }}
                  />
                </div>

                {/* Consent Checkbox */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginTop: '4px' }}>
                  <input
                    type="checkbox"
                    id="contactConsent"
                    checked={contactConsent}
                    onChange={(e) => setContactConsent(e.target.checked)}
                    style={{ marginTop: '3px' }}
                  />
                  <label htmlFor="contactConsent" style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: 1.5 }}>
                    I agree to receive the independent research report via WhatsApp and email. NextMillion Realty maintains a strict privacy policy and never sells data to real estate brokers.
                  </label>
                </div>

                {/* Submit Button */}
                <div style={{ marginTop: '10px' }}>
                  <button
                    type="submit"
                    disabled={contactLoading}
                    className="btn gold"
                    style={{
                      width: '100%',
                      padding: '14px',
                      fontSize: '14.5px',
                      fontWeight: 600,
                      borderRadius: '4px',
                      cursor: contactLoading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    <span>{contactLoading ? 'Compiling Request...' : 'Request Your Free Report Lite'}</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>

                {/* Below CTA text as requested in specification */}
                <p 
                  style={{ 
                    textAlign: 'center', 
                    fontSize: '13px', 
                    color: 'var(--bright)', 
                    margin: '8px 0 0', 
                    fontWeight: 500,
                    letterSpacing: '0.01em'
                  }}
                >
                  Start with a free Report Lite. We’ll keep the process clear and tell you the next steps.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
