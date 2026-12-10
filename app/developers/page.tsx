"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import developersData from "@/lib/data/hrera-developers.json";
import "./page.css";

interface HreraDeveloper {
  id: string;
  n: string;
  b: string;
  a: number;
  t: number;
  l: number;
  x: number;
}

const ALL = developersData as HreraDeveloper[];

export default function DevelopersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("active");
  const [page, setPage] = useState(40);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL.filter(
      (d) =>
        (!q || (d.n + " " + d.b).toLowerCase().includes(q)) &&
        (!filter ||
          (filter === "active" && d.a) ||
          (filter === "lapsed" && d.l) ||
          (filter === "def" && d.x))
    );

    if (sort === "az") {
      list.sort((a, b) => a.n.localeCompare(b.n));
    } else if (sort === "total") {
      list.sort((a, b) => b.t - a.t || a.n.localeCompare(b.n));
    } else {
      list.sort((a, b) => b.a - a.a || b.t - a.t || a.n.localeCompare(b.n));
    }

    return list;
  }, [query, filter, sort]);

  const visible = filtered.slice(0, page);

  return (
    <main className="nm-demo developers-page">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Developers · HRERA Gurugram</div>
          <h1>
            Every developer, <em className="metal">with its record.</em>
          </h1>
          <p className="lead">
            541 promoter companies have registered projects with HRERA Gurugram.
            Open any of them to see every registration, which are active, which
            lapsed, and which HRERA lists as defaulter or cancelled.
          </p>
          <div className="facts">
            <div>
              <b className="metal mono">541</b>
              <span>Developer companies</span>
            </div>
            <div>
              <b className="metal mono">1099</b>
              <span>Registrations read</span>
            </div>
            <div>
              <b className="metal mono">163</b>
              <span>With a lapsed registration</span>
            </div>
            <div>
              <b className="metal mono">3</b>
              <span>On the defaulter list</span>
            </div>
          </div>
        </div>
      </div>

      <section style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="dtools">
            <label>
              <span className="sr">Search developers</span>
              <input
                id="q"
                type="search"
                placeholder="Search by company or group name"
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(40);
                }}
              />
            </label>
            <label>
              <span className="sr">Show</span>
              <select
                id="f"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(40);
                }}
              >
                <option value="">All developers</option>
                <option value="active">With active projects</option>
                <option value="lapsed">With lapsed registrations</option>
                <option value="def">On the defaulter list</option>
              </select>
            </label>
            <label>
              <span className="sr">Sort</span>
              <select
                id="s"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(40);
                }}
              >
                <option value="active">Most active projects</option>
                <option value="az">Name A–Z</option>
                <option value="total">Most registrations</option>
              </select>
            </label>
          </div>

          <div className="dl">
            <div className="dr h">
              <span>Company</span>
              <span className="br">Group</span>
              <span className="n">Active</span>
              <span className="n tl">All</span>
              <span className="n">Lapsed / def.</span>
            </div>
            <div id="rows">
              {visible.length ? (
                visible.map((d) => (
                  <div className="dr" key={d.id}>
                    <Link href={`/builders/${d.id}`}>
                      <b>{d.n}</b>
                    </Link>
                    <span className="br" style={{ color: "var(--muted)" }}>
                      {d.b || "—"}
                    </span>
                    <span className="n">{d.a}</span>
                    <span className="n tl">{d.t}</span>
                    <span className="n">
                      {d.l ? <span className="w">{d.l}</span> : "0"} /{" "}
                      {d.x ? <span className="bd">{d.x}</span> : "0"}
                    </span>
                  </div>
                ))
              ) : (
                <div className="dr">No developers match.</div>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              alignItems: "center",
              padding: 20,
            }}
          >
            <span
              id="shown"
              style={{ font: "12px var(--mono)", color: "var(--dim)" }}
            >
              Showing {visible.length} of {filtered.length}
            </span>
            {visible.length < filtered.length && (
              <button
                className="btn btn-sm"
                id="more"
                type="button"
                onClick={() => setPage((p) => p + 40)}
              >
                Show 40 more
              </button>
            )}
          </div>

          <p style={{ font: "12px var(--mono)", color: "var(--dim)" }}>
            Grouped by the company name registered with HRERA. Group names are
            our match and should be confirmed. Source: HRERA Gurugram
            registered, lapsed and defaulter lists, read 9 Dec 2026.
          </p>
        </div>
      </section>
    </main>
  );
}
