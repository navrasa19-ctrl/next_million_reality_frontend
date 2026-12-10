"use client";

import "./page.css";

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import rawListings from "@/lib/data/hrera-listings.json";
import { HRERA_MARKETS, type HreraListing } from "@/lib/data/hrera-data";

const LISTINGS = (rawListings as HreraListing[]).filter((l) => l.show);

const fmtD = (iso: string) =>
  iso
    ? new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

const soon = (iso: string) =>
  Boolean(iso && (new Date(iso).getTime() - Date.now()) / 864e5 < 180);

const isRated = (l: HreraListing) =>
  Boolean(l.research && l.research.status === "published" && l.research.score != null);

const TYPE_OPTIONS = [
  { value: "", label: "All types" },
  { value: "Residential", label: "Residential" },
  { value: "Plotted / floors", label: "Plotted and floors" },
  { value: "Commercial", label: "Commercial" },
];

function ListingsInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [q, setQ] = useState(() => searchParams.get("q") ?? "");
  const [market, setMarket] = useState(() => searchParams.get("market") ?? "");
  const [dev, setDev] = useState("");
  const [sort, setSort] = useState<"rated" | "az" | "valid" | "market">("rated");
  const [type, setType] = useState("");
  const [page, setPage] = useState(30);

  useEffect(() => {
    const u = new URLSearchParams();
    if (market) u.set("market", market);
    if (q.trim()) u.set("q", q.trim());
    const qs = u.toString();
    router.replace(pathname + (qs ? "?" + qs : ""), { scroll: false });
  }, [market, q, pathname, router]);

  const ratedCount = useMemo(() => LISTINGS.filter(isRated).length, []);

  const marketCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const l of LISTINGS) {
      if (l.market) counts[l.market] = (counts[l.market] || 0) + 1;
    }
    return counts;
  }, []);

  const activeMarkets = useMemo(
    () => HRERA_MARKETS.filter((m) => m.activeProjects > 0),
    [],
  );

  const sortedStripMarkets = useMemo(
    () => [...activeMarkets].sort((a, b) => b.activeProjects - a.activeProjects),
    [activeMarkets],
  );

  const developers = useMemo(() => {
    const devs: Record<string, number> = {};
    for (const l of LISTINGS) {
      if (l.developer) devs[l.developer] = (devs[l.developer] || 0) + 1;
    }
    return Object.keys(devs)
      .sort()
      .map((name) => ({ name, count: devs[name] }));
  }, []);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const r = LISTINGS.filter((l) => {
      if (market && l.market !== market) return false;
      if (dev && l.developer !== dev) return false;
      if (type && l.type !== type) return false;
      if (
        ql &&
        ![
          l.name,
          l.developer,
          l.promoter,
          l.sector,
          l.marketName,
          l.rera.projectId,
          l.rera.certificate,
          l.address,
        ]
          .join(" ")
          .toLowerCase()
          .includes(ql)
      ) {
        return false;
      }
      return true;
    });

    const az = (a: HreraListing, b: HreraListing) => a.name.localeCompare(b.name);
    if (sort === "az") r.sort(az);
    else if (sort === "valid")
      r.sort((a, b) => a.rera.validUntil.localeCompare(b.rera.validUntil) || az(a, b));
    else if (sort === "market")
      r.sort((a, b) => a.marketName.localeCompare(b.marketName) || az(a, b));
    else
      r.sort(
        (a, b) =>
          Number(isRated(b)) - Number(isRated(a)) ||
          (b.research.score || 0) - (a.research.score || 0) ||
          az(a, b),
      );
    return r;
  }, [q, market, dev, type, sort]);

  const shown = useMemo(() => filtered.slice(0, page), [filtered, page]);

  const handleReset = () => {
    setQ("");
    setMarket("");
    setDev("");
    setSort("rated");
    setType("");
    setPage(30);
  };

  const handleStripClick = (slug: string) => {
    setMarket((prev) => (prev === slug ? "" : slug));
    setPage(30);
    document.querySelector(".toolbar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="top" className="listings-page">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Listings · Gurugram</div>
          <h1>
            Every active project in Gurugram.{" "}
            <em className="metal">Ranked by evidence.</em>
          </h1>
          <p className="lead">
            526 projects hold a valid HRERA Gurugram registration today. We list all of
            them so you can find any project, check its registration, and ask for an
            independent report. A project gets a NextMillion Score only after our
            research desk has checked it, and nobody can pay to move up this list.
          </p>
          <div className="facts">
            <div>
              <b className="metal mono">526</b>
              <span>Active registrations</span>
            </div>
            <div>
              <b className="metal mono">11</b>
              <span>Micro-markets</span>
            </div>
            <div>
              <b className="metal mono">{ratedCount}</b>
              <span>Rated by our desk</span>
            </div>
            <div>
              <b className="metal mono">0</b>
              <span>Paid placements</span>
            </div>
          </div>
          <div className="mk-strip" aria-label="Jump to a micro-market">
            {sortedStripMarkets.map((m) => (
              <button
                key={m.slug}
                type="button"
                aria-pressed={market === m.slug}
                onClick={() => handleStripClick(m.slug)}
              >
                {m.name} <b>{marketCounts[m.slug] || 0}</b>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="toolbar">
        <div className="wrap">
          <div className="tb">
            <label className="search">
              <span className="sr">Search projects</span>
              <svg viewBox="0 0 16 16">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
              <input
                type="search"
                placeholder="Search by project, developer, sector or RERA number"
                autoComplete="off"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(30);
                }}
              />
            </label>
            <label>
              <span className="sr">Micro-market</span>
              <select
                value={market}
                onChange={(e) => {
                  setMarket(e.target.value);
                  setPage(30);
                }}
              >
                <option value="">All micro-markets</option>
                {activeMarkets.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name} ({marketCounts[m.slug] || 0})
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr">Developer</span>
              <select
                value={dev}
                onChange={(e) => {
                  setDev(e.target.value);
                  setPage(30);
                }}
              >
                <option value="">All developers</option>
                {developers.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name} ({d.count})
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr">Sort</span>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as typeof sort);
                  setPage(30);
                }}
              >
                <option value="rated">Rated first, then A–Z</option>
                <option value="az">Project name A–Z</option>
                <option value="valid">Registration ending soonest</option>
                <option value="market">Micro-market</option>
              </select>
            </label>
            <button className="reset" type="button" onClick={handleReset}>
              Clear filters
            </button>
          </div>
          <div className="types" role="group" aria-label="Project type">
            {TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.value || "all"}
                type="button"
                aria-pressed={type === opt.value}
                onClick={() => {
                  setType(opt.value);
                  setPage(30);
                }}
              >
                {opt.label}
              </button>
            ))}
            <span className="count" aria-live="polite">
              {filtered.length} of {LISTINGS.length} projects
            </span>
          </div>
        </div>
      </div>

      <section style={{ paddingTop: 28 }}>
        <div className="wrap">
          <div className="list">
            <div className="lh">
              <span>Project</span>
              <span>Location</span>
              <span>Type</span>
              <span>HRERA registration</span>
              <span>NextMillion research</span>
              <span />
            </div>
            <div>
              {shown.length > 0 ? (
                shown.map((l) => {
                  const rated = isRated(l);
                  return (
                    <article className="row" key={l.id}>
                      <div className="pn">
                        <Link href={`/listings/${l.id}`}>
                          <b>{l.name}</b>
                        </Link>
                        <span>
                          {l.developerId ? (
                            <Link href={`/builders/${l.developerId}`}>
                              {l.developer || l.promoter}
                            </Link>
                          ) : (
                            l.developer || l.promoter
                          )}
                        </span>
                        {l.flags?.defaulter && (
                          <span className="dflag">On HRERA defaulter list</span>
                        )}
                      </div>
                      <div className="loc">
                        <b>{l.marketName}</b>
                        <span>{l.sector || l.address}</span>
                      </div>
                      <div className="ty">{l.type}</div>
                      <div className="rr">
                        {l.rera.detailUrl ? (
                          <a
                            href={l.rera.detailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {l.rera.projectId}
                          </a>
                        ) : (
                          l.rera.projectId
                        )}
                        <br />
                        <span className={soon(l.rera.validUntil) ? "soon" : "ok"}>
                          Valid until {fmtD(l.rera.validUntil)}
                        </span>
                      </div>
                      <div className="rs">
                        {rated ? (
                          <>
                            <span className="score">
                              {l.research.score}
                              <small> / 100</small>
                            </span>
                            <span className={`gb g${l.research.grade}`}>
                              Grade {l.research.grade}
                            </span>
                          </>
                        ) : (
                          <span className="unrated">Not yet rated</span>
                        )}
                      </div>
                      <div className="act">
                        <Link
                          className={`btn btn-sm${rated ? " btn-gold" : ""}`}
                          href={`/?project=${encodeURIComponent(l.name)}#request`}
                        >
                          {rated ? "Get the report" : "Request report"}
                        </Link>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="empty">
                  <b>No projects match</b>
                  Try a different spelling, or clear the filters.
                </div>
              )}
            </div>
          </div>
          <div className="more-row">
            <span>
              {filtered.length ? `Showing ${shown.length} of ${filtered.length}` : ""}
            </span>
            {shown.length < filtered.length && (
              <button
                className="btn btn-sm"
                type="button"
                onClick={() => setPage((p) => p + 30)}
              >
                Show 30 more
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="band" id="how">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow">How to read this list</div>
              <h2>
                Registered is not the same as <em className="metal">recommended.</em>
              </h2>
            </div>
            <p>
              An HRERA registration means a project is allowed to sell. It says nothing
              about price, delivery record or returns. That is what our research adds.
            </p>
          </div>
          <div className="notes">
            <div className="note-box">
              <h3>What &quot;active&quot; means</h3>
              <p>
                The project&apos;s HRERA Gurugram registration is valid on the date
                shown at the bottom of this page. Projects whose registration has
                lapsed, been revoked or been completed are not listed here.
              </p>
            </div>
            <div className="note-box">
              <h3>Why most projects show no score</h3>
              <p>
                We score a project only after checking it on six layers: builder record,
                price, RERA compliance, market, investment case and disclosure. Until
                then it shows &quot;Not yet rated&quot;. Request a report and we will
                prioritise it.
              </p>
            </div>
            <div className="note-box">
              <h3>How the order works</h3>
              <p>
                Rated projects come first, ordered by the evidence. The rest follow
                alphabetically. No developer can pay to appear higher, and commercial
                relationships are disclosed on each report.
              </p>
            </div>
            <div className="note-box">
              <h3>Where the data comes from</h3>
              <p>
                Project names, promoters, addresses, registration numbers and validity
                dates come from the public HRERA Gurugram register. Micro-market and
                project type are worked out by us from the registered address and name,
                and are checked by our desk.
              </p>
            </div>
            <div className="note-box">
              <h3>Something wrong or missing?</h3>
              <p>
                If a project&apos;s details are out of date, or you are the developer
                and want to reply to our findings, write to us through the report
                request form. We correct errors and publish builders&apos; replies.
              </p>
            </div>
            <div className="note-box">
              <h3>Before you book</h3>
              <ul>
                <li>
                  Open the HRERA link and read the latest quarterly progress report
                </li>
                <li>Ask for the full cost sheet, not the basic price</li>
                <li>Check the builder&apos;s delivery record on past projects</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ListingsInner />
    </Suspense>
  );
}
