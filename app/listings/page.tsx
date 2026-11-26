"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { MARKET_SLUGS, PROJECTS, type Layer, type Project, type Status, type Grade } from "@/lib/data/projects";

/* ---------- Formatting ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

// Fixed month names keep server and browser output identical.
function monthName(s: string) {
  if (!s || s === "Ready to move") return "Ready";
  const parts = s.split("-");
  if (parts.length < 2) return s;
  const [y, m] = parts;
  return `${MONTHS[Number(m) - 1] || m} ${y}`;
}

function dateText(s: string) {
  if (!s) return "";
  const parts = s.split("-");
  if (parts.length < 3) return s;
  const [y, m, d] = parts;
  return `${Number(d)} ${MONTHS[Number(m) - 1] || m} ${y}`;
}

function budgetText(p: Project) {
  const n = (v: number) => (v < 1 ? String(Math.round(v * 100)) : v.toFixed(2).replace(/\.?0+$/, ""));
  if (p.minCr >= 1) return `₹${n(p.minCr)}–${n(p.maxCr)} Cr`;
  if (p.maxCr < 1) return `₹${n(p.minCr)}–${n(p.maxCr)} L`;
  return `₹${n(p.minCr)} L–${n(p.maxCr)} Cr`;
}

/* ---------- Filters and sorting ---------- */

const PAGE_SIZE = 9;
const MAX_COMPARE = 3;
const MARKETS = [...new Set(PROJECTS.map((p) => p.market))];
const GRADES: Grade[] = ["A", "B", "C"];
const BHKS = [2, 3, 4];
const BUDGETS = [
  { key: "lt1", label: "Under ₹1 Cr", min: 0, max: 1 },
  { key: "1to2", label: "₹1–2 Cr", min: 1, max: 2 },
  { key: "2to3", label: "₹2–3 Cr", min: 2, max: 3 },
  { key: "gt3", label: "₹3 Cr+", min: 3, max: 99 },
];
const STATUSES: { key: Status; label: string }[] = [
  { key: "uc", label: "Under construction" },
  { key: "ready", label: "Ready to move" },
];

type Filters = {
  q: string;
  market: string[];
  budget: string[];
  bhk: number[];
  status: Status[];
  grade: Grade[];
  possBy: string;
  minScore: number;
  verifiedOnly: boolean;
};

const NO_FILTERS: Filters = {
  q: "",
  market: [],
  budget: [],
  bhk: [],
  status: [],
  grade: [],
  possBy: "",
  minScore: 0,
  verifiedOnly: false,
};

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
const query = (f: Filters) => f.q.trim().toLowerCase();

function matches(p: Project, f: Filters, skip?: "market") {
  const q = query(f);
  if (q && !`${p.name} ${p.developer} ${p.sector}`.toLowerCase().includes(q)) return false;
  if (skip !== "market" && f.market.length && !f.market.includes(p.market)) return false;
  if (
    f.budget.length &&
    !BUDGETS.some((b) => f.budget.includes(b.key) && p.minCr < b.max && p.maxCr >= b.min)
  )
    return false;
  if (f.bhk.length && !p.bhk.some((x) => f.bhk.includes(x))) return false;
  if (f.status.length && !f.status.includes(p.status)) return false;
  if (f.possBy && p.possession && Number(p.possession.slice(0, 4)) > Number(f.possBy)) return false;
  if (p.score < f.minScore) return false;
  if (f.grade.length && !f.grade.includes(p.grade)) return false;
  if (f.verifiedOnly && p.verification !== "verified") return false;
  return true;
}

const SORTS = {
  base: { label: "Projected appreciation (base)", fn: (a: Project, b: Project) => b.base - a.base || b.score - a.score },
  score: { label: "NextMillion Score", fn: (a: Project, b: Project) => b.score - a.score },
  priceAsc: { label: "Price per sq ft: low to high", fn: (a: Project, b: Project) => a.pricePerSqft - b.pricePerSqft },
  priceDesc: { label: "Price per sq ft: high to low", fn: (a: Project, b: Project) => b.pricePerSqft - a.pricePerSqft },
  poss: { label: "Earliest possession", fn: (a: Project, b: Project) => a.possession.localeCompare(b.possession) },
  fresh: { label: "Recently verified", fn: (a: Project, b: Project) => b.asOf.localeCompare(a.asOf) },
};
type SortKey = keyof typeof SORTS;
type View = "grid" | "list";

/* ---------- Page head ---------- */

function Kpis() {
  const avg = PROJECTS.reduce((a, p) => a + p.base, 0) / PROJECTS.length;
  const verified = PROJECTS.filter((p) => p.verification === "verified").length;
  const kpis = [
    [String(PROJECTS.length), "Projects tracked"],
    [`${avg.toFixed(1)}%`, "Avg base / yr"],
    [`${verified}/${PROJECTS.length}`, "Verified"],
  ];
  return (
    <div className="kpis">
      {kpis.map(([value, label]) => (
        <div className="kpi" key={label}>
          <b className="metal">{value}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Filter rail ---------- */

function Chips<T extends string | number>({
  items,
  selected,
  onToggle,
}: {
  items: { key: T; label: string }[];
  selected: T[];
  onToggle: (v: T) => void;
}) {
  return (
    <div className="chips">
      {items.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className="chipbtn"
          aria-pressed={selected.includes(key)}
          onClick={() => onToggle(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function FilterRail({
  filters: f,
  open,
  onChange,
  onClear,
  onClose,
}: {
  filters: Filters;
  open: boolean;
  onChange: (patch: Partial<Filters>) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  return (
    <aside className={open ? "rail open" : "rail"} aria-label="Filters">
      <div className="rail-head">
        <h2>Filters</h2>
        <button className="clear" type="button" onClick={onClear}>
          Clear all
        </button>
      </div>
      <div className="fgroup" style={{ borderTop: 0, paddingTop: 10 }}>
        <label className="search">
          <span className="sr">Search projects or developers</span>
          <svg viewBox="0 0 16 16">
            <circle cx="7" cy="7" r="5" />
            <path d="m11 11 3.5 3.5" />
          </svg>
          <input
            ref={searchRef}
            type="search"
            placeholder="Search project or developer"
            value={f.q}
            onChange={(e) => onChange({ q: e.target.value })}
          />
        </label>
      </div>
      <div className="fgroup">
        <h3>Micro-market</h3>
        <div className="checks">
          {MARKETS.map((m) => (
            <label className="check" key={m}>
              <input
                type="checkbox"
                checked={f.market.includes(m)}
                onChange={() => onChange({ market: toggle(f.market, m) })}
              />
              {m}
              <span className="c">{PROJECTS.filter((p) => p.market === m && matches(p, f, "market")).length}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="fgroup">
        <h3>Budget</h3>
        <Chips items={BUDGETS} selected={f.budget} onToggle={(v) => onChange({ budget: toggle(f.budget, v) })} />
      </div>
      <div className="fgroup">
        <h3>Configuration</h3>
        <Chips
          items={BHKS.map((n) => ({ key: n, label: `${n} BHK` }))}
          selected={f.bhk}
          onToggle={(v) => onChange({ bhk: toggle(f.bhk, v) })}
        />
      </div>
      <div className="fgroup">
        <h3>Status</h3>
        <Chips items={STATUSES} selected={f.status} onToggle={(v) => onChange({ status: toggle(f.status, v) })} />
      </div>
      <div className="fgroup">
        <h3>
          <label htmlFor="fPoss">Possession by</label>
        </h3>
        <select id="fPoss" value={f.possBy} onChange={(e) => onChange({ possBy: e.target.value })}>
          <option value="">Any time</option>
          <option value="2027">End of 2027</option>
          <option value="2028">End of 2028</option>
          <option value="2029">End of 2029</option>
        </select>
      </div>
      <div className="fgroup rangebox">
        <h3>
          <label htmlFor="fScore">Minimum NextMillion Score</label>
          <output htmlFor="fScore">{f.minScore ? `${f.minScore}+` : "Any"}</output>
        </h3>
        <input
          id="fScore"
          type="range"
          min={0}
          max={90}
          step={5}
          value={f.minScore}
          onChange={(e) => onChange({ minScore: Number(e.target.value) })}
        />
      </div>
      <div className="fgroup">
        <h3>Grade</h3>
        <Chips
          items={GRADES.map((g) => ({ key: g, label: `Grade ${g}` }))}
          selected={f.grade}
          onToggle={(v) => onChange({ grade: toggle(f.grade, v) })}
        />
      </div>
      <div className="fgroup">
        <label className="switch">
          Verified data only
          <input
            type="checkbox"
            checked={f.verifiedOnly}
            onChange={(e) => onChange({ verifiedOnly: e.target.checked })}
          />
        </label>
      </div>
      <div className="rail-foot">
        <button className="btn" type="button" onClick={onClear}>
          Clear
        </button>
        <button className="btn btn-gold" type="button" onClick={onClose}>
          Show results
        </button>
      </div>
    </aside>
  );
}

/** Removable pills for every filter that is switched on. */
function activePills(f: Filters, change: (patch: Partial<Filters>) => void) {
  const pills: { label: string; remove: () => void }[] = [];
  const add = (label: string, patch: Partial<Filters>) => pills.push({ label, remove: () => change(patch) });
  f.market.forEach((v) => add(v, { market: toggle(f.market, v) }));
  f.budget.forEach((v) => add(BUDGETS.find((b) => b.key === v)!.label, { budget: toggle(f.budget, v) }));
  f.bhk.forEach((v) => add(`${v} BHK`, { bhk: toggle(f.bhk, v) }));
  f.status.forEach((v) => add(STATUSES.find((s) => s.key === v)!.label, { status: toggle(f.status, v) }));
  f.grade.forEach((v) => add(`Grade ${v}`, { grade: toggle(f.grade, v) }));
  if (f.possBy) add(`Possession by ${f.possBy}`, { possBy: "" });
  if (f.minScore) add(`Score ${f.minScore}+`, { minScore: 0 });
  if (f.verifiedOnly) add("Verified only", { verifiedOnly: false });
  if (query(f)) add(`“${query(f)}”`, { q: "" });
  return pills;
}

/* ---------- Project cards and rows ---------- */

const projectHref = (p: Project) => `/listings/${p.slug}`;
const reportHref = (p: Project) => `/request-report?project=${p.slug}`;

/** Decorative skyline, generated the same way on every render from a seed. */
function skyline(seed: number) {
  let x = seed * 97 + 11;
  const rnd = () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
  const rects: ReactNode[] = [];
  let left = 0;
  while (left < 400) {
    const w = 22 + rnd() * 34;
    const h = 40 + rnd() * 90;
    rects.push(
      <rect key={rects.length} className="tw" x={left} y={140 - h} width={w - 4} height={h} fillOpacity={(0.08 + rnd() * 0.12).toFixed(2)} />,
    );
    for (let y = 140 - h + 8; y < 136; y += 11)
      for (let k = left + 5; k < left + w - 8; k += 8)
        if (rnd() > 0.62)
          rects.push(
            <rect key={rects.length} className="wn" x={k} y={y} width={3} height={4} fillOpacity={(0.25 + rnd() * 0.5).toFixed(2)} />,
          );
    left += w;
  }
  return (
    <svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {rects}
    </svg>
  );
}

const ART = new Map(PROJECTS.map((p, i) => [p.slug, skyline(i + 2)]));

function VerificationChip({ project: p }: { project: Project }) {
  const [cls, text] = {
    verified: ["v-ok", `Verified ${p.asOf && dateText(p.asOf)}`],
    stale: ["v-stale", `Stale · last ${p.asOf && dateText(p.asOf)}`],
    pending: ["v-pend", "Pending verification"],
  }[p.verification];
  return (
    <span className={`chip ${cls} ver`}>
      <i />
      {text}
    </span>
  );
}

function Disclosure({ commercial }: { commercial: boolean }) {
  return (
    <p className={commercial ? "disc" : "disc none"}>
      <svg viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="6.5" />
        <path d="M8 7v4M8 4.8v.2" />
      </svg>
      {commercial
        ? "We may earn a developer commission if you buy here. It does not affect this score or rank."
        : "No commercial relationship with this developer."}
    </p>
  );
}

function ProjectionRange({ project: p }: { project: Project }) {
  const pos = (v: number) => `${(v / 12) * 100}%`; // scale runs from 0% to 12%
  return (
    <div>
      <div className="rng-row">
        <span>Projected per year</span>
        <span className="mono" style={{ color: "var(--fg)" }}>
          {p.lo}% – {p.hi}%
        </span>
      </div>
      <div className="rng-track">
        <div className="rng-band" style={{ left: pos(p.lo), width: pos(p.hi - p.lo) }} />
        <div className="rng-base" style={{ left: pos(p.base) }} />
      </div>
      <div className="rng-scale">
        <span>0%</span>
        <span>base {p.base}%</span>
        <span>12%</span>
      </div>
    </div>
  );
}

type ItemProps = {
  project: Project;
  rank: number;
  compared: boolean;
  onCompare: (slug: string) => void;
};

function CompareBox({ project: p, compared, onCompare, inline }: Omit<ItemProps, "rank"> & { inline?: boolean }) {
  return (
    <label className="cmpbox" style={inline ? { position: "static" } : undefined}>
      <input type="checkbox" checked={compared} onChange={() => onCompare(p.slug)} />
      Compare
    </label>
  );
}

function ProjectCard({ project: p, rank, compared, onCompare }: ItemProps) {
  return (
    <article className={compared ? "pj sel" : "pj"}>
      <div className="pj-art">
        {ART.get(p.slug)}
        <span className="pj-rank">#{rank}</span>
        <span className="chip st">{p.status === "ready" ? "Ready" : "Under construction"}</span>
        <VerificationChip project={p} />
        <CompareBox project={p} compared={compared} onCompare={onCompare} />
      </div>
      <div className="pj-body">
        <h3>
          <Link href={projectHref(p)}>{p.name}</Link>
        </h3>
        <div className="meta">
          <span>{p.developer}</span>
          <span>{p.sector}, {p.market}</span>
        </div>
        <div className="facts">
          <div><span>Price</span><b>{inr(p.pricePerSqft)}</b></div>
          <div><span>Budget</span><b>{budgetText(p)}</b></div>
          <div><span>Possession</span><b>{monthName(p.possession)}</b></div>
        </div>
        <div className="meta">
          <span>{p.bhk.join(", ")} BHK</span>
          <span>per sq ft benchmark</span>
        </div>
        <ProjectionRange project={p} />
        <div className="scoreline">
          <b>
            {p.score}
            <small> / 100</small>
          </b>
          <span className={`gb g${p.grade}`}>Grade {p.grade}</span>
        </div>
        <Disclosure commercial={p.commercial} />
        <div className="acts2">
          <Link className="btn" href={projectHref(p)}>View project</Link>
          <Link className="btn btn-gold" href={reportHref(p)}>Request report ↗</Link>
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ project: p, rank, compared, onCompare }: ItemProps) {
  return (
    <div className={compared ? "lrow sel" : "lrow"}>
      <span className="rk">#{rank}</span>
      <div>
        <h3>
          <Link href={projectHref(p)}>{p.name}</Link>
        </h3>
        <small>{p.developer} · {p.bhk.join(", ")} BHK · {monthName(p.possession)}</small>
        {p.commercial && <small style={{ color: "var(--info)" }}>Commercial relationship disclosed</small>}
      </div>
      <div className="c-mkt">
        <span style={{ fontSize: 14 }}>{p.market}</span>
        <small>{p.sector}</small>
      </div>
      <div className="c-price">
        <span className="mono">{inr(p.pricePerSqft)}</span>
        <small>{budgetText(p)}</small>
      </div>
      <div className="c-rng">
        <ProjectionRange project={p} />
      </div>
      <div className="sc">
        <b>{p.score}</b>
        <span className={`gb g${p.grade}`}>{p.grade}</span>
      </div>
      <div className="la">
        <CompareBox project={p} compared={compared} onCompare={onCompare} inline />
        <Link className="btn btn-sm btn-gold" href={reportHref(p)}>Report ↗</Link>
      </div>
    </div>
  );
}

/* ---------- Sheets (slide-in panels) ---------- */

function Sheet({
  eyebrow,
  titleId,
  className,
  onClose,
  children,
}: {
  eyebrow: string;
  titleId: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <div className="sheet" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={className} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="panel-top">
          <span className="eyebrow">{eyebrow}</span>
          <button ref={closeRef} className="icon-btn" type="button" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 18 18">
              <path d="M4 4l10 10M14 4 4 14" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------- Compare ---------- */

/** Marks the best value in a row, unless every value ties. */
function bestOf(values: number[], higherIsBetter = true) {
  const top = higherIsBetter ? Math.max(...values) : Math.min(...values);
  const allSame = values.every((v) => v === top);
  return values.map((v) => v === top && !allSame);
}

function CompareTable({ projects: list }: { projects: Project[] }) {
  const numberRow = (label: string, values: number[], format: (v: number) => string, higher = true) => {
    const best = bestOf(values, higher);
    return (
      <tr>
        <th>{label}</th>
        {values.map((v, i) => (
          <td key={list[i].slug} className={best[i] ? "mono best" : "mono"}>{format(v)}</td>
        ))}
      </tr>
    );
  };
  const textRow = (label: string, render: (p: Project) => ReactNode) => (
    <tr>
      <th>{label}</th>
      {list.map((p) => (
        <td key={p.slug}>{render(p)}</td>
      ))}
    </tr>
  );
  const section = (label: string) => (
    <tr className="sec">
      <th colSpan={list.length + 1}>{label}</th>
    </tr>
  );

  return (
    <table className="cmp">
      <thead>
        <tr>
          <th />
          {list.map((p) => (
            <th key={p.slug}>
              {p.name}
              <small>{p.developer} · {p.market}</small>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {numberRow("NextMillion Score", list.map((p) => p.score), (v) => `${v} / 100`)}
        {textRow("Grade", (p) => <span className={`gb g${p.grade}`}>Grade {p.grade}</span>)}
        {numberRow("Base appreciation", list.map((p) => p.base), (v) => `${v}% / yr`)}
        {textRow("Projected range", (p) => <span className="mono">{p.lo}% – {p.hi}%</span>)}
        {numberRow("Price per sq ft", list.map((p) => p.pricePerSqft), inr, false)}
        {textRow("Budget", (p) => <span className="mono">{budgetText(p)}</span>)}
        {textRow("Configuration", (p) => `${p.bhk.join(", ")} BHK`)}
        {textRow("Possession", (p) => monthName(p.possession))}
        {section("Six-layer breakdown")}
        {(Object.keys(list[0].layers) as Layer[]).map((layer) => {
          const best = bestOf(list.map((p) => p.layers[layer]));
          return (
            <tr key={layer}>
              <th>{layer}</th>
              {list.map((p, i) => (
                <td key={p.slug}>
                  <div className="lb">
                    <span className={best[i] ? "mono best" : "mono"} style={{ width: 26 }}>{p.layers[layer]}</span>
                    <span className="track">
                      <i style={{ width: `${p.layers[layer]}%` }} />
                    </span>
                  </div>
                </td>
              ))}
            </tr>
          );
        })}
        {section("Data and disclosure")}
        {textRow("Verification", (p) =>
          p.verification === "verified" ? (
            <span style={{ color: "var(--good)" }}>Verified {dateText(p.asOf)}</span>
          ) : p.verification === "stale" ? (
            <span style={{ color: "var(--bad)" }}>Stale since {dateText(p.asOf)}</span>
          ) : (
            <span style={{ color: "var(--warn)" }}>Pending</span>
          ),
        )}
        {textRow("Commercial relationship", (p) =>
          p.commercial ? <span style={{ color: "var(--info)" }}>Yes, disclosed</span> : "None",
        )}
        {textRow("", (p) => (
          <Link className="btn btn-sm btn-gold" href={reportHref(p)}>Request report ↗</Link>
        ))}
      </tbody>
    </table>
  );
}

function CompareTray({
  projects,
  onRemove,
  onCompare,
}: {
  projects: Project[];
  onRemove: (slug: string) => void;
  onCompare: () => void;
}) {
  return (
    <div className="tray">
      <span className="lbl">Compare</span>
      <div className="slots">
        {projects.map((p) => (
          <span className="slot" key={p.slug}>
            {p.name}
            <button type="button" onClick={() => onRemove(p.slug)} aria-label={`Remove ${p.name}`}>×</button>
          </span>
        ))}
        {Array.from({ length: MAX_COMPARE - projects.length }, (_, i) => (
          <span className="slot empty-slot" key={i}>Add a project</span>
        ))}
      </div>
      <button className="btn btn-gold btn-sm" type="button" disabled={projects.length < 2} onClick={onCompare}>
        {projects.length < 2 ? "Pick one more" : `Compare ${projects.length}`}
      </button>
    </div>
  );
}

/* ---------- Developer notes ---------- */

const SAMPLE_RESPONSE = `{ "slug": "aranya-heights",
  "name": "Aranya Heights",
  "developer": { "name": "Northstar Habitat", "slug": "northstar-habitat" },
  "market": "dwarka-expressway", "sector": "Sector 106",
  "status": "under_construction", "possession": "2028-12",
  "configs": [2, 3], "budget": { "minCr": 1.25, "maxCr": 2.10 },
  "pricePerSqft": 14500,
  "score": 78, "grade": "B",
  "layers": { "builder": 82, "price": 74, "rera": 88, "market": 76, "investment": 71, "digital": 79 },
  "projection": { "lo": 4, "base": 7, "hi": 10, "modelVersion": "v1" },
  "verification": { "status": "verified", "asOf": "2026-11-18" },
  "disclosure": { "commercialRelationship": false } }`;

function DeveloperNotes({ onClose }: { onClose: () => void }) {
  return (
    <Sheet eyebrow="For the development team" titleId="devTitle" className="panel narrow dev" onClose={onClose}>
      <h2 id="devTitle">/listings backend notes</h2>
      <h3>Endpoint <code>GET /api/listings</code></h3>
      <ul>
        <li>Query: <code>q</code>, <code>market[]</code>, <code>budget[]</code> (lt1, 1to2, 2to3, gt3 in ₹ Cr), <code>bhk[]</code>, <code>status[]</code>, <code>possBy</code>, <code>minScore</code>, <code>grade[]</code>, <code>verifiedOnly</code>, <code>sort</code>, <code>page</code>, <code>pageSize</code> (default 9).</li>
        <li>Response includes <code>total</code> and facet counts per filter value, so the counts beside each micro-market stay correct.</li>
        <li>Keep every filter in the page URL so a filtered view can be shared and indexed.</li>
      </ul>
      <pre>{SAMPLE_RESPONSE}</pre>
      <h3>Rules</h3>
      <ul>
        <li>Rank is computed server-side from the published model. There is no manual rank field.</li>
        <li>Commission terms live in a separate table. Scoring and ranking code never reads it; only the disclosure flag reaches this endpoint.</li>
        <li>Only research-desk approved records are returned. Past the freshness window, <code>status</code> becomes <code>stale</code>.</li>
        <li>Compare reuses the same objects; no extra endpoint is needed for up to three projects.</li>
        <li>Card links go to <code>/listings/[slug]</code>. Request report pre-fills the project on <code>/request-report</code>.</li>
      </ul>
    </Sheet>
  );
}

/* ---------- Page Main Component ---------- */

function Listings({ initialMarket }: { initialMarket: string | null }) {
  const initialName = initialMarket ? MARKET_SLUGS[initialMarket] : undefined;

  const [filters, setFilters] = useState<Filters>(() =>
    initialName ? { ...NO_FILTERS, market: [initialName] } : NO_FILTERS,
  );
  const [sort, setSort] = useState<SortKey>("base");
  const [view, setView] = useState<View>("grid");
  const [shown, setShown] = useState(PAGE_SIZE);
  const [compare, setCompare] = useState<string[]>([]);
  const [railOpen, setRailOpen] = useState(false);
  const [sheet, setSheet] = useState<"compare" | "dev" | null>(null);
  const [toast, setToast] = useState("");
  const filterButton = useRef<HTMLButtonElement>(null);

  const change = (patch: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setShown(PAGE_SIZE);
  };
  const clearAll = () => change(NO_FILTERS);

  const toggleCompare = (slug: string) => {
    if (!compare.includes(slug) && compare.length >= MAX_COMPARE) {
      setToast("You can compare up to three projects. Remove one first.");
      return;
    }
    setCompare(toggle(compare, slug));
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const closeRail = () => {
    setRailOpen(false);
    filterButton.current?.focus();
  };

  useEffect(() => {
    if (!railOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setRailOpen(false);
      filterButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [railOpen]);

  const results = PROJECTS.filter((p) => matches(p, filters)).sort(SORTS[sort].fn);
  const visible = results.slice(0, shown);
  const pills = activePills(filters, change);
  const compared = compare.map((slug) => PROJECTS.find((p) => p.slug === slug)!);
  const Item = view === "list" ? ProjectRow : ProjectCard;

  return (
    <div className={compare.length ? "nm-listings has-tray" : "nm-listings"}>
      <main id="top">
        <div className="page-head">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">Listings</span>
            </nav>
            <div className="ph-grid">
              <div>
                <div className="eyebrow">Listings · Gurgaon</div>
                <h1>
                  Every project we track, <em className="metal">ranked by evidence.</em>
                </h1>
                <p className="lead">
                  Filter by budget, configuration and possession, then compare up to three projects side by side.
                  Rankings come from our published model, and no developer can pay to move up.
                </p>
              </div>
              <div>
                <Kpis />
                <details className="rank-note">
                  <summary>How this list is ranked</summary>
                  <div>
                    <p>The default order is the base-case projected appreciation from our model. Ties are broken by NextMillion Score.</p>
                    <p>Commercial relationships are disclosed on each project and never change its position, score or grade.</p>
                    <p>Each project shows when our research desk last verified it. Stale data is flagged, not hidden.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap layout">
          <FilterRail filters={filters} open={railOpen} onChange={change} onClear={clearAll} onClose={closeRail} />

          <div>
            <div className="toolbar">
              <button ref={filterButton} className="btn btn-sm filter-btn" type="button" onClick={() => setRailOpen(true)}>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M2 4h12M4 8h8M6 12h4" />
                </svg>
                Filters <span>{pills.length ? `(${pills.length})` : ""}</span>
              </button>
              <p className="count" aria-live="polite">
                <b>{results.length}</b> of {PROJECTS.length} projects
              </p>
              <div className="tb-right">
                <label className="sr" htmlFor="sort">Sort by</label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value as SortKey);
                    setShown(PAGE_SIZE);
                  }}
                >
                  {Object.entries(SORTS).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
                <div className="viewseg" role="group" aria-label="View">
                  <button type="button" aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => setView("grid")}>
                    <svg viewBox="0 0 16 16">
                      <rect x="2" y="2" width="5" height="5" rx="1" />
                      <rect x="9" y="2" width="5" height="5" rx="1" />
                      <rect x="2" y="9" width="5" height="5" rx="1" />
                      <rect x="9" y="9" width="5" height="5" rx="1" />
                    </svg>
                  </button>
                  <button type="button" aria-pressed={view === "list"} aria-label="List view" onClick={() => setView("list")}>
                    <svg viewBox="0 0 16 16">
                      <path d="M2 4h12M2 8h12M2 12h12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="active">
              {pills.map((pill) => (
                <button className="pill" type="button" key={pill.label} onClick={pill.remove}>
                  {pill.label}
                  <span aria-hidden="true">×</span>
                  <span className="sr">Remove filter</span>
                </button>
              ))}
              {pills.length > 0 && (
                <button className="clear" type="button" onClick={clearAll}>Clear all</button>
              )}
            </div>

            <div className={view === "list" ? "results list" : "results"}>
              {results.length === 0 ? (
                <div className="empty">
                  <h3>No projects match these filters.</h3>
                  <p>
                    Try a wider budget, another micro-market or a lower minimum score. You can also request a report for
                    a project we don’t track yet.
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
              ) : (
                <>
                  {view === "list" && (
                    <div className="lrow head">
                      <span>Rank</span>
                      <span>Project</span>
                      <span className="c-mkt">Market</span>
                      <span className="c-price">Price / sq ft</span>
                      <span className="c-rng">Projected appreciation</span>
                      <span>Score</span>
                      <span />
                    </div>
                  )}
                  {visible.map((p, i) => (
                    <Item
                      key={p.slug}
                      project={p}
                      rank={i + 1}
                      compared={compare.includes(p.slug)}
                      onCompare={toggleCompare}
                    />
                  ))}
                </>
              )}
            </div>

            {results.length > 0 && (
              <div className="more">
                <p>Showing {visible.length} of {results.length}</p>
                <div className="bar">
                  <i style={{ width: `${(visible.length / results.length) * 100}%` }} />
                </div>
                {visible.length < results.length && (
                  <button className="btn" type="button" onClick={() => setShown((n) => n + PAGE_SIZE)}>
                    Load {Math.min(PAGE_SIZE, results.length - visible.length)} more
                  </button>
                )}
              </div>
            )}

            <p className="disclaimer">
              Projects, developers, prices, scores and verification dates shown here are fictional sample data for design
              review. Projected appreciation ranges are estimates based on stated assumptions, not guarantees, and not
              investment advice. Where NextMillion Realty may earn a developer commission on a completed transaction, the
              project says so. These relationships never influence scores, rankings or research conclusions.
            </p>
          </div>
        </div>
      </main>

      {compared.length > 0 && (
        <CompareTray projects={compared} onRemove={toggleCompare} onCompare={() => setSheet("compare")} />
      )}

      {sheet === "compare" && (
        <Sheet eyebrow="Side by side" titleId="cmpTitle" className="panel" onClose={() => setSheet(null)}>
          <h2 id="cmpTitle">Compare projects</h2>
          <div className="cmp-scroll">
            <CompareTable projects={compared} />
          </div>
          <p className="disclaimer" style={{ marginTop: 20 }}>
            Green marks the strongest value in each row. Sample data.
          </p>
        </Sheet>
      )}
      {sheet === "dev" && <DeveloperNotes onClose={() => setSheet(null)} />}

      <button className="dev-fab" type="button" onClick={() => setSheet("dev")}>
        <svg viewBox="0 0 16 16">
          <path d="M5 4 1 8l4 4M11 4l4 4-4 4" />
        </svg>
        Developer notes
      </button>
      {toast && (
        <div className="toast" role="status">{toast}</div>
      )}
    </div>
  );
}

/** Reads ?market=<slug>, which the Markets page uses to link here. */
function ListingsFromUrl() {
  const market = useSearchParams().get("market");
  return <Listings key={market ?? "all"} initialMarket={market} />;
}

export default function ListingsPage() {
  return (
    <Suspense fallback={<Listings initialMarket={null} />}>
      <ListingsFromUrl />
    </Suspense>
  );
}
