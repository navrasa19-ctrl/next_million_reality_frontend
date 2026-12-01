'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ReportLayers, ScoreExplorer, MarketCards, ListingCards, Calculator, MagazineForm, ReportForm, Skyline } from '@/components/home/DemoWidgets';
import { DemoHeader } from '@/components/layout/DemoHeader';

export default function HomePage(){return <div className="nm-demo">
<DemoHeader home />
<main id="top">
<div className="hero">
  <Skyline />
  <div className="wrap hero-in">
    <div>
      <div className="eyebrow">Independent real estate intelligence · Gurgaon</div>
      <h1>Know before<br/>you <em className="metal">buy.</em></h1>
      <p className="lead">Every project and every developer is checked on six layers before we share a word. Builder track record, RERA filings, fair price and realistic returns, written for the buyer and never for the seller.</p>
      <div className="cta-row">
        <a className="btn btn-gold" href="#request">Get your free Report Lite <span className="arr">↗</span></a>
        <a className="btn" href="#score">How we score projects</a>
      </div>
      <div className="trust">
        <div><b className="metal">6</b><span>Intelligence layers</span></div>
        <div><b className="metal">0</b><span>Paid rankings</span></div>
        <div><b className="metal">100%</b><span>Commissions disclosed</span></div>
      </div>
    </div>
    <aside className="card-rc" aria-label="Sample Builder Report Card">
      <div className="rc-head">
        <div><span className="chip">Builder Report Card</span><h3>Aranya Heights</h3><p>Northstar Habitat · Dwarka Expressway</p></div>
        <span className="chip" style={{"color":"var(--dim)"}}>Sample</span>
      </div>
      <div className="rc-score">
        <svg className="ring" viewBox="0 0 110 110" role="img" aria-label="NextMillion Score 78 out of 100">
          <circle className="t" cx="55" cy="55" r="48" fill="none" strokeWidth="8"/>
          <circle className="v" cx="55" cy="55" r="48" fill="none" strokeWidth="8" transform="rotate(-90 55 55)" style={{"--dash":"235.6"} as React.CSSProperties}/>
          <text x="55" y="60" textAnchor="middle">78</text><text className="s" x="55" y="76" textAnchor="middle">/ 100</text>
        </svg>
        <div className="grade"><b>Grade B</b>Solid, with points to verify</div>
      </div>
      <ReportLayers />
      <div className="rng">
        <div className="rng-row"><span>Projected appreciation, per year</span><span className="mono" style={{"color":"var(--fg)"}}>4% – 10%</span></div>
        <div className="rng-track"><div className="rng-band" style={{"left":"33.3%","width":"50%"}}></div><div className="rng-base" style={{"left":"58.3%"}}></div></div>
        <div className="rng-scale"><span>0%</span><span>base 7%</span><span>12%</span></div>
      </div>
      <p className="rc-foot">Every fact carries a source and an as-of date. Ranges are estimates, not guarantees.</p>
    </aside>
  </div>
</div>

<section className="band" id="problem">
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">Why we exist</div><h2>Most buyers don’t lose money to the market. They lose it to <em className="metal">missing information.</em></h2></div>
      <p>When you commit your next million, almost everyone around the deal is paid to sell. Nobody is paid to verify. That is the gap we fill.</p>
    </div>
    <div className="probs">
      <article className="prob"><span className="tag">Information gap</span><h3>The brochure shows the clubhouse.</h3><p>It leaves out pending litigation, delayed approvals and the builder’s real delivery record.</p></article>
      <article className="prob"><span className="tag">Biased channels</span><h3>Rankings are for sale.</h3><p>On most portals the top spot goes to whoever pays for it, and advice rarely comes with evidence behind it.</p></article>
      <article className="prob"><span className="tag">No benchmark</span><h3>Price per sq ft means little alone.</h3><p>Without carpet efficiency, extra charges and resale liquidity, a headline rate cannot tell you if a deal is fair.</p></article>
    </div>
  </div>
</section>

<section id="score">
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">The NextMillion Score</div><h2>Six layers.<br/>One <em className="metal">clear</em> number.</h2></div>
      <p>A score out of 100, built from weighted evidence. The same inputs always give the same score, and no payment can move it. Tap a layer to see what we check.</p>
    </div>
    <ScoreExplorer />
<p className="note">Weightings shown are provisional until the methodology is finalised and published.</p>
  </div>
</section>

<section className="band" id="markets">
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">Market intelligence</div><h2>Gurgaon, corridor by <em className="metal">corridor.</em></h2></div>
      <p>Price benchmarks and growth trends for the micro-markets that matter. No figure goes live until our research desk has checked it.</p>
    </div>
    <div className="pipe" aria-label="How market data is published">
      <div><b>1</b><span><strong>Fetched from approved sources</strong>RERA filings, registered deeds, official notices</span></div>
      <div><b>2</b><span><strong>Checked by our research desk</strong>An analyst verifies, a second reviewer approves</span></div>
      <div><b>3</b><span><strong>Published with source and date</strong>Stale figures are flagged, never hidden</span></div>
    </div>
    <MarketCards />
    <div className="more">
      <div><h3>Every corridor, in depth</h3><p>Sector-level pages with price history, supply, infrastructure timelines and the projects we track in each market.</p></div>
      <Link className="btn btn-gold" href="/markets">Explore all markets <span className="arr">↗</span></Link>
    </div>
    <p className="demo">Sample figures for design review. Replace with research-desk verified data before launch.</p>
  </div>
</section>

<section id="listings">
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">Listings</div><h2>Ranked by evidence, <em className="metal">never by ad spend.</em></h2></div>
      <p>Every project is placed by its projected appreciation range and NextMillion Score. Nobody can pay to move up this list.</p>
    </div>
    <ListingCards />
    <div className="more">
      <div><h3>See every project we monitor</h3><p>Filter by budget, BHK, possession date, micro-market and grade. Open any project for its full evidence trail.</p></div>
      <Link className="btn btn-gold" href="/listings">Explore all listings <span className="arr">↗</span></Link>
    </div>
    <p className="demo">Project and builder names are fictional sample data for design review.</p>
  </div>
</section>

<section className="band" id="tools">
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">Investor tools</div><h2>Make the numbers <em className="metal">make sense.</em></h2></div>
      <p>Set your own assumptions and see three scenarios side by side. These are calculations, not forecasts.</p>
    </div>
    <Calculator />
  </div>
</section>

<section id="why"><span id="why-us"/>
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">The NextMillion difference</div><h2>Built for the buyer’s <em className="metal">side of the table.</em></h2></div>
      <p>How we compare with the two places most Gurgaon buyers start.</p>
    </div>
    <div className="cmp-scroll">
      <table className="cmp">
        <thead><tr><th></th><th><span>Typical</span>Broker</th><th><span>Typical</span>Listing portal</th><th className="us"><span>Independent</span>NextMillion Realty</th></tr></thead>
        <tbody>
          <tr><th>How they earn</th><td>Commission from the developer</td><td>Sponsored placements and lead sales</td><td className="us">Report fees, plus a disclosed developer commission if you buy through us</td></tr>
          <tr><th>Who ranks first</th><td>The project with the best payout</td><td>The highest bidder</td><td className="us">The project the evidence supports</td></tr>
          <tr><th>Commission disclosed</th><td>Not always</td><td>Not applicable</td><td className="us">Always, before you decide</td></tr>
          <tr><th>What you get</th><td>A site visit and a pitch</td><td>Photos and asking prices</td><td className="us">Six-layer report with sources and dates</td></tr>
          <tr><th>Future returns</th><td>Verbal promises</td><td>Rarely shown</td><td className="us">Conservative, base and optimistic ranges</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section className="band" id="reports">
  <div className="wrap">
    <div className="head">
      <div><div className="eyebrow">What you can get</div><h2>From a quick check to a <em className="metal">full dossier.</em></h2></div>
      <p>Start free. Go deeper only when the decision is worth it. Every report you request lives in your account.</p>
    </div>
    <div className="tiers">
      <article className="tier"><span className="eyebrow">Free · first report</span><h3>Report Lite</h3><p>A fast first read on any Gurgaon project.</p>
        <ul><li>RERA registration snapshot</li><li>Builder grade</li><li>Price benchmark</li><li>A short, honest take</li></ul>
        <a className="btn" href="#request">Request Report Lite</a></article>
      <article className="tier feat"><span className="eyebrow">Small fee</span><h3>Builder Report Card</h3><p>The full six-layer analysis, delivered on WhatsApp with a PDF.</p>
        <ul><li>Complete NextMillion Score breakdown</li><li>Projected appreciation range with assumptions</li><li>Risk flags and what to verify</li><li>Every fact with source and date</li></ul>
        <a className="btn btn-gold" href="#request">Unlock the full report <span className="arr">↗</span></a></article>
      <article className="tier"><span className="eyebrow">By consultation</span><h3>NRI &amp; portfolio advisory</h3><p>A private session to stress-test your plans across corridors and holding periods.</p>
        <ul><li>Corridor allocation review</li><li>Holding and exit scenarios</li><li>Commercial terms disclosed upfront</li></ul>
        <a className="btn" href="#request">Ask about advisory</a></article>
    </div>
  </div>
</section>

<section id="independence">
  <div className="wrap indep">
    <div>
      <div className="eyebrow">Independence policy</div>
      <p className="manifest" style={{"marginTop":"20px"}}>Our research is independent. <em className="metal">Our business model is transparent.</em></p>
      <p className="lead" style={{"marginTop":"24px"}}>We may earn commissions from developers when a buyer completes a property transaction through our platform. These commercial relationships never influence project scores, rankings or research conclusions.</p>
      <Link className="btn" href="/independence-policy" style={{"marginTop":"34px"}}>Read the full policy</Link>
    </div>
    <div>
      <div className="promise"><svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="11"/><path d="M6 22 22 6"/></svg><div><h3>Scores and rankings are never for sale</h3><p>No developer can pay to appear higher, change a grade or soften a finding.</p></div></div>
      <div className="promise"><svg viewBox="0 0 28 28"><path d="M4 14h20M14 4v20"/><rect x="3" y="3" width="22" height="22" rx="3"/></svg><div><h3>Commercial relationships are disclosed</h3><p>If we could earn a commission on a project, its listing and report say so.</p></div></div>
      <div className="promise"><svg viewBox="0 0 28 28"><path d="M5 4h13l5 5v15H5z"/><path d="M9 13h10M9 18h7"/></svg><div><h3>Sources on every fact</h3><p>Each material claim shows where it came from and when it was checked.</p></div></div>
      <div className="promise"><svg viewBox="0 0 28 28"><path d="M4 20c4-8 8-8 10-4s6 4 10-4"/></svg><div><h3>Ranges, never promises</h3><p>Projections come with their assumptions, and builders get a right of reply.</p></div></div>
    </div>
  </div>
</section>

<section className="band" id="magazine">
  <div className="wrap mag">
    <div className="mag-stage" aria-hidden="true">
      <div className="book back"><div className="cv light">
        <div className="mh">NextMillion<small>MAGAZINE</small></div>
        <div className="cv-issue"><span>ISSUE 02</span><span>COMING Q1 2027</span></div>
        <div className="cv-main">Corridor<br/>wars.</div>
        <ul className="cv-lines"><li>Dwarka Expressway vs SPR</li><li>Who delivered on time in 2026</li></ul>
        <div className="cv-foot"><span>GURGAON EDITION</span><i className="barcode"></i></div>
      </div></div>
      <div className="book front"><div className="cv">
        <i className="wm"></i>
        <div className="mh">NextMillion<small>MAGAZINE</small></div>
        <div className="cv-issue"><span>ISSUE 01 · WINTER 2026</span><span>GURGAON</span></div>
        <div className="cv-main">Before<br/>you<br/>book.</div>
        <ul className="cv-lines"><li>The real price per sq ft</li><li>RERA escrow, decoded</li><li>Ask the Founder: five buyer questions</li></ul>
        <div className="cv-foot"><span>FREE DIGITAL EDITION<br/>LIMITED PRINT RUN</span><i className="barcode"></i></div>
      </div></div>
    </div>

    <div className="mag-copy">
      <div className="eyebrow">NextMillion Magazine · Quarterly</div>
      <h2>The quarterly Gurgaon buyers <em className="metal">read first.</em></h2>
      <p>Research you can act on, written without a single paid page. Free as a digital edition, with a limited print run for early readers.</p>
      <ol className="toc" aria-label="Inside Issue 01">
        <li><span className="pg">04</span><div><b>The Buyer’s Brief</b><span>Questions to ask before you book a home</span></div></li>
        <li><span className="pg">12</span><div><b>Beyond the Brochure</b><span>What a headline price per sq ft leaves out</span></div></li>
        <li><span className="pg">20</span><div><b>Corridor Watch</b><span>Dwarka Expressway, sector by sector</span></div></li>
        <li><span className="pg">28</span><div><b>Ask the Founder</b><span>Straight answers to five reader questions</span></div></li>
      </ol>
      <MagazineForm />
      <div className="mag-links">
        <Link className="tlink" href="/magazine">Browse all issues ↗</Link>

      </div>
    </div>
  </div>
</section>

<section id="request"><span id="contact"/>
  <div className="wrap req">
    <div>
      <div className="eyebrow">Free Report Lite</div>
      <h2>Before you sign, <em className="metal">know what you’re buying.</em></h2>
      <p className="lead">Tell us the project. Your first report is free, delivered on WhatsApp and saved to your account. No sales pressure, and no obligation to buy through us.</p>
      <div className="steps">
        <div className="step"><b>1</b><div><h3>Name the project</h3><p>Any under-construction or ready project in Gurgaon.</p></div></div>
        <div className="step"><b>2</b><div><h3>We run the six layers</h3><p>RERA, builder record, price and market checks.</p></div></div>
        <div className="step"><b>3</b><div><h3>Get it on WhatsApp</h3><p>Then find it any time under My reports, with an option to unlock the full card.</p></div></div>
      </div>
    </div>
    <ReportForm />
  </div>
</section>
</main>

<footer>
  <div className="wrap">
    <div className="foot">
      <div><Image className="logo-img" src="/images/nextmillion-logo-transparent.png" alt="NextMillion Realty" width={220} height={167} /><p style={{"font":"italic 18px var(--display)","color":"var(--muted)","marginTop":"14px"}}>We look beyond the sales pitch.</p><p className="demo">Gurgaon, Haryana, India</p></div>
      <div><h4>Explore</h4><Link href="/listings">Listings</Link><Link href="/markets">Markets</Link><a href="#score">NextMillion Score</a><a href="#tools">Tools</a></div>
      <div><h4>Research</h4><a href="#reports">Builder Report Card</a><a href="#magazine">Magazine</a><Link href="/account">My reports</Link></div>
      <div><h4>Trust</h4><a href="#independence">Independence policy</a><Link href="/#score">Methodology</Link><Link href="/developers">Corrections and right of reply</Link><a href="#request">Contact</a></div>
    </div>
    <div className="legal">
      <p>All appreciation figures are projections based on stated assumptions. They are estimates, not guarantees, and not investment advice. Verify every detail independently before investing.</p>
      <span>© 2026 NextMillion Realty</span>
    </div>
  </div>
</footer>


</div>}
