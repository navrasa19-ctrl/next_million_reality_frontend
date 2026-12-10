"use client";

import "./page.css";

import Link from "next/link";
import { useMemo } from "react";
import { HRERA_MARKETS, type HreraMarket } from "@/lib/data/hrera-data";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function StatBox({
  label,
  value,
  format,
}: {
  label: string;
  value: number | null;
  format: (v: number) => string;
}) {
  return (
    <div className="st">
      <span>{label}</span>
      {value == null ? (
        <b className="pend">Pending verification</b>
      ) : (
        <b>{format(value)}</b>
      )}
    </div>
  );
}

export default function MarketsPage() {
  const markets: HreraMarket[] = useMemo(
    () =>
      HRERA_MARKETS.filter((m) => m.show !== false && m.activeProjects > 0).sort(
        (a, b) => b.activeProjects - a.activeProjects,
      ),
    [],
  );

  const maxProjects = useMemo(
    () => Math.max(...markets.map((m) => m.activeProjects)),
    [markets],
  );

  return (
    <main id="top" className="markets-page">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Market intelligence · Gurugram</div>
          <h1>
            Gurugram, corridor <em className="metal">by corridor.</em>
          </h1>
          <p className="lead">
            Gurugram is not one market. A flat on Golf Course Extension Road and a
            plot in Sohna follow different rules, prices and risks. Here is where the
            active projects are, what defines each corridor, and what to check before
            you buy in it.
          </p>
          <div className="facts">
            <div>
              <b className="metal mono">11</b>
              <span>Micro-markets tracked</span>
            </div>
            <div>
              <b className="metal mono">526</b>
              <span>Active HRERA registrations</span>
            </div>
            <div>
              <b className="metal mono">New Gurgaon</b>
              <span>Most active corridor</span>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow">Where the supply is</div>
              <h2>
                Active projects <em className="metal">by micro-market.</em>
              </h2>
            </div>
            <p>
              Counted from the public HRERA Gurugram register: every project whose
              registration is valid today. Select a corridor to read about it.
            </p>
          </div>
          <div className="supply">
            {markets.map((m, i) => (
              <a className="sb" href={`#${m.slug}`} key={m.slug}>
                <span>{m.name}</span>
                <span className="tr">
                  <i
                    style={{
                      width: `${(m.activeProjects / maxProjects) * 100}%`,
                      transitionDelay: `${i * 0.06}s`,
                    }}
                  />
                </span>
                <b>{m.activeProjects}</b>
              </a>
            ))}
          </div>
          <div className="legend">
            <span>Source: HRERA Gurugram register, 9 December 2026</span>
            <span>4 projects awaiting a location check are not shown</span>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow">The corridors</div>
              <h2>
                Read the market <em className="metal">before the brochure.</em>
              </h2>
            </div>
            <p>
              Price benchmarks and growth figures appear only once our research desk
              has verified them against registered deals and published research. Until
              then they show as pending.
            </p>
          </div>
          <div className="mkt">
            {markets.map((m) => {
              const t = m.byType || {};
              const tot = m.activeProjects || 1;
              const res = t["Residential"] || 0;
              const plot = t["Plotted / floors"] || 0;
              const com = t["Commercial"] || 0;
              const s = m.stats || {};

              return (
                <article className="mc" id={m.slug} key={m.slug}>
                  <div>
                    <div className="mc-h">
                      <span className="chip">{m.tag}</span>
                    </div>
                    <h2 style={{ marginTop: 14 }}>{m.name}</h2>
                    <p className="sect">{m.sectors}</p>
                    <p className="sum">{m.summary}</p>
                    <h4>Check before you buy here</h4>
                    <ul>
                      {(m.whatToCheck || []).map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    {m.topDevelopers && m.topDevelopers.length > 0 && (
                      <>
                        <h4>Developers with the most active projects</h4>
                        <div className="devs">
                          {m.topDevelopers.map((d) => (
                            <span key={d.name}>
                              {d.name}
                              <b>{d.count}</b>
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  <div className="side">
                    <div className="big">
                      <b className="metal">{m.activeProjects}</b>
                      <span>
                        Active HRERA
                        <br />
                        registrations
                      </span>
                    </div>
                    <div>
                      <div className="mix" aria-label="Project mix">
                        <i
                          className="c-res"
                          style={{ width: `${(res / tot) * 100}%` }}
                        />
                        <i
                          className="c-plot"
                          style={{ width: `${(plot / tot) * 100}%` }}
                        />
                        <i
                          className="c-com"
                          style={{ width: `${(com / tot) * 100}%` }}
                        />
                      </div>
                      <div className="mix-l">
                        <span>
                          <i className="c-res" />
                          Residential {res}
                        </span>
                        <span>
                          <i className="c-plot" />
                          Plotted and floors {plot}
                        </span>
                        <span>
                          <i className="c-com" />
                          Commercial {com}
                        </span>
                      </div>
                    </div>
                    <div className="stats">
                      <StatBox
                        label="Avg price, all-in"
                        value={s.avgPricePerSqft}
                        format={(v) => `${inr(v)}/sq ft`}
                      />
                      <StatBox
                        label="3-year growth"
                        value={s.cagr3y}
                        format={(v) => `+${v}% a year`}
                      />
                      <StatBox
                        label="Rental yield"
                        value={s.rentalYield}
                        format={(v) => `${v}%`}
                      />
                      <StatBox
                        label="Unsold stock"
                        value={s.unsoldMonths}
                        format={(v) => `${v} months`}
                      />
                    </div>
                    <Link className="btn" href={`/listings?market=${m.slug}`}>
                      See all {m.activeProjects} projects{" "}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="notes">
            <div className="note-box">
              <h3>How we draw the corridors</h3>
              <p>
                Each project is placed by the sector in its HRERA-registered address.
                Corridor boundaries follow how buyers and the market usually describe
                Gurugram; some sectors sit on the border of two corridors.
              </p>
            </div>
            <div className="note-box">
              <h3>Where the numbers come from</h3>
              <p>
                Project counts come from the HRERA Gurugram register. Prices, growth
                and rental yields will come from registered sale deeds and established
                research reports, each shown with its source and date.
              </p>
            </div>
            <div className="note-box">
              <h3>What this page is not</h3>
              <p>
                It is not investment advice, and a busy corridor is not automatically
                a good buy. Use it to compare like with like, then check the specific
                project.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
