"use client";

import "../directory-design.css";
import "./page.css";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { MARKETS, QUARTERS, YEARS, type Market } from "@/lib/data/markets";

/* ---------- Helpers ---------- */

const DEFAULT_SLUG = "dwarka-expressway";
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function niceStep(x: number) {
  const p = Math.pow(10, Math.floor(Math.log10(x || 1)));
  const n = x / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

/** Inclusive list of axis ticks. */
function ticks(from: number, to: number, step: number) {
  const out: number[] = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
}

function mix(a: string, b: string, t: number) {
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const B = rgb(b);
  return (
    "#" +
    rgb(a)
      .map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0"))
      .join("")
  );
}

const C3_MIN = Math.min(...MARKETS.map((m) => m.c3));
const C3_MAX = Math.max(...MARKETS.map((m) => m.c3));
function growthColor(v: number) {
  const t = (v - C3_MIN) / (C3_MAX - C3_MIN);
  return t < 0.5 ? mix("#7a5a22", "#c99838", t * 2) : mix("#c99838", "#fbe7a6", (t - 0.5) * 2);
}

const onActivate = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

const scrollToProfile = () =>
  document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });

/* ---------- Selected corridor, kept in the URL hash ---------- */

const HASH_EVENT = "nm:hash";

function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  window.addEventListener(HASH_EVENT, cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(HASH_EVENT, cb);
  };
}

function useSelectedMarket() {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash.slice(1),
    () => "",
  );
  const market =
    MARKETS.find((m) => m.slug === hash) ?? MARKETS.find((m) => m.slug === DEFAULT_SLUG)!;
  const select = (slug: string) => {
    window.history.replaceState(null, "", "#" + slug);
    window.dispatchEvent(new Event(HASH_EVENT));
  };
  return [market, select] as const;
}

/* ---------- Page head KPIs ---------- */

function Kpis() {
  const avg = MARKETS.reduce((a, m) => a + m.price, 0) / MARKETS.length;
  const kpis = [
    [String(MARKETS.length), "Corridors tracked"],
    [inr(avg), "Avg per sq ft"],
    [`${C3_MAX}%`, "Top 3-yr growth"],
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

/* ---------- Map and summary ---------- */

type SelectProps = { selected: Market; onSelect: (slug: string) => void };

function CorridorMap({ selected, onSelect }: SelectProps) {
  return (
    <svg className="map" viewBox="0 0 800 560" role="group" aria-label="Schematic map of Gurgaon corridors">
      <g className="grid">
        {ticks(0, 800, 80).map((x) => (
          <line key={`x${x}`} x1={x} y1={0} x2={x} y2={560} />
        ))}
        {ticks(0, 560, 80).map((y) => (
          <line key={`y${y}`} x1={0} y1={y} x2={800} y2={y} />
        ))}
      </g>

      <path className="road major" d="M760 40 L80 540" />
      <text className="rlabel" x="96" y="512" transform="rotate(-36 96 512)">NH-48</text>
      <path className="road major" d="M330 20 C300 90 240 160 255 240 S300 330 335 352" />
      <text className="rlabel" x="300" y="70" transform="rotate(-64 300 70)">DWARKA EXPWY</text>
      <path className="road" d="M612 110 L612 300" />
      <text className="rlabel" x="622" y="140">GOLF COURSE RD</text>
      <path className="road" d="M612 300 C605 360 585 420 560 480" />
      <text className="rlabel" x="430" y="505">GOLF COURSE EXT RD</text>
      <path className="road" d="M590 395 C500 400 380 400 250 418" />
      <text className="rlabel" x="290" y="432">SPR</text>
      <path className="road" d="M520 250 C570 330 640 420 720 520" />
      <text className="rlabel" x="668" y="400" transform="rotate(52 668 400)">SOHNA RD</text>
      <text className="place" x="700" y="74">to Delhi</text>
      <text className="place" x="350" y="28">Dwarka</text>
      <text className="place" x="30" y="548">Manesar</text>

      {MARKETS.map((m) => {
        const r = 12 + ((m.price - 7000) / 26000) * 16;
        const on = m.slug === selected.slug;
        return (
          <g
            key={m.slug}
            className={on ? "zone on" : "zone"}
            tabIndex={0}
            role="button"
            aria-pressed={on}
            aria-label={`${m.name}, ${inr(m.price)} per sq ft, ${m.c3}% 3-year growth`}
            onClick={() => onSelect(m.slug)}
            onKeyDown={onActivate(() => onSelect(m.slug))}
          >
            <circle className="halo" cx={m.x} cy={m.y} r={r + 26} />
            <circle className="dot" cx={m.x} cy={m.y} r={r} fill={growthColor(m.c3)} />
            <text x={m.x} y={m.y + r + 18} textAnchor="middle">{m.name}</text>
            <text className="val" x={m.x} y={m.y + r + 33} textAnchor="middle">
              +{m.c3}% · 3 yr
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Summary({ selected: m, onSelect }: SelectProps) {
  return (
    <aside className="summary" aria-live="polite">
      <div className="chiprow">
        <span className="chip">{m.type}</span>
        <span className="chip">
          <i />
          Pending verification
        </span>
      </div>
      <div>
        <h3>{m.name}</h3>
        <p className="sub">{m.sectors}</p>
      </div>
      <div className="statgrid">
        <div className="st"><span>Avg price</span><b>{inr(m.price)}</b><small>per sq ft</small></div>
        <div className="st"><span>1-yr change</span><b className="up">+{m.c1}%</b><small>vs last year</small></div>
        <div className="st"><span>3-yr growth</span><b>{m.c3}%</b><small>per year</small></div>
        <div className="st"><span>Rental yield</span><b>{m.yld}%</b><small>gross</small></div>
      </div>
      <button className="btn btn-gold" type="button" onClick={scrollToProfile}>
        Open full profile ↓
      </button>
      <div className="picker" role="group" aria-label="Choose corridor">
        {MARKETS.map((x) => (
          <button key={x.slug} type="button" aria-pressed={x.slug === m.slug} onClick={() => onSelect(x.slug)}>
            {x.name}
          </button>
        ))}
      </div>
    </aside>
  );
}

/* ---------- Profile charts ---------- */

function HistoryChart({ market: m }: { market: Market }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 720, H = 280, l = 64, r = 20, t = 20, b = 34;
  const iw = W - l - r, ih = H - t - b;
  const v = m.hist;
  const step = niceStep((Math.max(...v) - Math.min(...v)) / 4);
  const lo = Math.floor(Math.min(...v) / step) * step;
  const hi = Math.ceil(Math.max(...v) / step) * step;
  const X = (i: number) => l + (i / (v.length - 1)) * iw;
  const Y = (x: number) => t + ih - ((x - lo) / (hi - lo)) * ih;
  const pts = v.map((x, i) => `${X(i)},${Y(x)}`);
  const band = iw / (v.length - 1);

  return (
    <svg
      className="chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${m.name} average price per sq ft from ${YEARS[0]} to ${YEARS[YEARS.length - 1]}: ${v.map(inr).join(", ")}`}
    >
      {ticks(lo, hi + 1, step).map((x) => (
        <g key={x}>
          <line className="gl" x1={l} x2={W - r} y1={Y(x)} y2={Y(x)} />
          <text className="ax" x={l - 10} y={Y(x) + 4} textAnchor="end">{inr(x)}</text>
        </g>
      ))}
      {YEARS.map((y, i) => (
        <text key={y} className="ax" x={X(i)} y={H - 10} textAnchor="middle">{y}</text>
      ))}
      <path className="area" d={`M${pts.join("L")}L${X(v.length - 1)},${t + ih}L${l},${t + ih}Z`} />
      <polyline className="ln" points={pts.join(" ")} />
      {v.map((x, i) => {
        const last = i === v.length - 1;
        return <circle key={i} className={last ? "pt last" : "pt"} cx={X(i)} cy={Y(x)} r={last ? 6 : 4} />;
      })}
      {hover !== null && (
        <g
          className="tip"
          transform={`translate(${Math.max(l, Math.min(X(hover) - 75, W - r - 150))},${Math.max(0, Y(v[hover]) - 44)})`}
        >
          <rect rx={8} width={150} height={30} />
          <text x={12} y={20}>{`${YEARS[hover]}  ${inr(v[hover])}`}</text>
        </g>
      )}
      {v.map((_, i) => (
        <rect
          key={i}
          className="hit"
          x={X(i) - band / 2}
          y={t}
          width={band}
          height={ih}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
        />
      ))}
    </svg>
  );
}

function SupplyChart({ market: m }: { market: Market }) {
  const W = 520, H = 240, l = 48, r = 10, t = 24, b = 30;
  const iw = W - l - r, ih = H - t - b;
  const d = m.sup;
  const max = Math.max(...d.flat());
  const step = niceStep(max / 4);
  const top = Math.ceil(max / step) * step;
  const Y = (x: number) => t + ih - (x / top) * ih;
  const gw = iw / d.length;
  const bw = Math.min(22, gw / 3);
  const lastSold = d[d.length - 1][1];

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Units launched and sold by quarter in ${m.name}`}>
      {ticks(0, top, step).map((x) => (
        <g key={x}>
          <line className="gl" x1={l} x2={W - r} y1={Y(x)} y2={Y(x)} />
          <text className="ax" x={l - 8} y={Y(x) + 4} textAnchor="end">
            {x >= 1000 ? `${x / 1000}k` : x}
          </text>
        </g>
      ))}
      {d.map(([launched, sold], i) => {
        const cx = l + gw * i + gw / 2;
        return (
          <g key={QUARTERS[i]}>
            <rect className="b1" x={cx - bw - 2} y={Y(launched)} width={bw} height={t + ih - Y(launched)} rx={3} />
            <rect className="b2" x={cx + 2} y={Y(sold)} width={bw} height={t + ih - Y(sold)} rx={3} />
            <text className="ax" x={cx} y={H - 8} textAnchor="middle">{QUARTERS[i]}</text>
          </g>
        );
      })}
      <text className="vl" x={l + gw * (d.length - 1) + gw / 2 + 2 + bw / 2} y={Y(lastSold) - 6} textAnchor="middle">
        {lastSold.toLocaleString("en-IN")}
      </text>
    </svg>
  );
}

function Health({ market: m }: { market: Market }) {
  const rows: [string, string, number][] = [
    ["Absorption (12 months)", `${m.abs}%`, m.abs],
    ["Unsold inventory", `${m.inv} months`, Math.min(100, (m.inv / 30) * 100)],
    ["New launches (12 months)", `${m.launch} projects`, Math.min(100, (m.launch / 25) * 100)],
    ["Gross rental yield", `${m.yld}%`, (m.yld / 4) * 100],
  ];
  return (
    <div className="metric-list">
      <div>
        <span className="big metal">{m.abs}%</span>
        <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 6 }}>of new supply sold in the last year</p>
      </div>
      {rows.map(([label, value, pct]) => (
        <div className="metric" key={label}>
          <div>
            <span>{label}</span>
            <b>{value}</b>
          </div>
          <span className="meter">
            <i style={{ width: `${pct}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

const STATUS_LABEL = { done: "Completed", ongoing: "Under way", planned: "Planned" } as const;

function Profile({ market: m }: { market: Market }) {
  const first = m.hist[0];
  const gain = ((m.hist[m.hist.length - 1] / first - 1) * 100).toFixed(0);
  return (
    <section className="band" id="profile">
      <div className="wrap">
        <div className="profile-head">
          <div>
            <div className="eyebrow">{m.type} · {m.sectors}</div>
            <h2>{m.name}</h2>
            <p>{m.desc}</p>
          </div>
          <div className="pacts">
            <Link className="btn" href={`/listings?market=${m.slug}`}>
              {m.list ? `See ${m.list} projects in Listings` : "See projects in Listings"}
            </Link>
            <Link className="btn btn-gold" href={`/?project=${encodeURIComponent(m.name + " corridor report")}#request`}>
              Request corridor report ↗
            </Link>
          </div>
        </div>

        <div className="pgrid">
          <div className="panel-c span8">
            <h3>
              Average price per sq ft <small>+{gain}% since {YEARS[0]}</small>
            </h3>
            {/* key resets the tooltip when the corridor changes */}
            <HistoryChart key={m.slug} market={m} />
          </div>
          <div className="panel-c span4">
            <h3>Market health</h3>
            <Health market={m} />
          </div>
          <div className="panel-c span6">
            <h3>
              New supply vs units sold <small>Last 6 quarters</small>
            </h3>
            <SupplyChart market={m} />
            <div className="keys">
              <span><i style={{ background: "var(--line-strong)" }} />Units launched</span>
              <span><i style={{ background: "var(--gold)" }} />Units sold</span>
            </div>
          </div>
          <div className="panel-c span6">
            <h3>
              Infrastructure timeline <small>Sample milestones</small>
            </h3>
            <ol className="timeline">
              {m.infra.map(([year, label, status]) => (
                <li className={status} key={label}>
                  <span className="yr">{year}</span> <span className="s">{STATUS_LABEL[status]}</span>
                  <b>{label}</b>
                </li>
              ))}
            </ol>
          </div>
          <div className="panel-c" style={{ gridColumn: "span 12" }}>
            <h3>What to watch</h3>
            <div className="watch">
              <div className="pos">
                <h4>Working in its favour</h4>
                <ul>{m.pos.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="neg">
                <h4>Risks to check</h4>
                <ul>{m.neg.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </div>

        <div className="cta-band">
          <div>
            <h3>Thinking of buying on {m.name}?</h3>
            <p>
              Our corridor report covers every tracked project, builder delivery records, price benchmarks against
              registered deals and a conservative-to-optimistic outlook.
            </p>
          </div>
          <Link className="btn btn-gold" href={`/?project=${encodeURIComponent(m.name + " corridor report")}#request`}>
            Request corridor report ↗
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Compare ---------- */

type NumKey = "price" | "c1" | "c3" | "yld" | "inv" | "launch" | "abs";
type SortKey = "name" | NumKey;

const COLUMNS: { key: NumKey; label: string; format: (v: number) => string }[] = [
  { key: "price", label: "Avg ₹ / sq ft", format: inr },
  { key: "c1", label: "1-yr change", format: (v) => `+${v}%` },
  { key: "c3", label: "3-yr growth", format: (v) => `${v}%` },
  { key: "yld", label: "Rental yield", format: (v) => `${v}%` },
  { key: "inv", label: "Unsold (months)", format: String },
  { key: "launch", label: "Launches (12m)", format: String },
  { key: "abs", label: "Absorption", format: (v) => `${v}%` },
];

function CompareTable({ selected, onSelect }: SelectProps) {
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "c3", dir: -1 });

  const rows = [...MARKETS].sort((a, b) =>
    sort.key === "name" ? a.name.localeCompare(b.name) * sort.dir : (a[sort.key] - b[sort.key]) * sort.dir,
  );

  const sortBy = (key: SortKey) =>
    setSort((s) =>
      s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: key === "name" ? 1 : -1 },
    );

  const open = (slug: string) => {
    onSelect(slug);
    scrollToProfile();
  };

  const headers: { key: SortKey; label: string }[] = [{ key: "name", label: "Corridor" }, ...COLUMNS];

  return (
    <div className="tbl-wrap">
      <table className="mt">
        <thead>
          <tr>
            {headers.map(({ key, label }) => {
              const active = sort.key === key;
              return (
                <th
                  scope="col"
                  key={key}
                  aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : undefined}
                >
                  <button type="button" onClick={() => sortBy(key)}>
                    {label}
                    <span className="ar">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((m) => (
            <tr
              key={m.slug}
              className={m.slug === selected.slug ? "on" : undefined}
              tabIndex={0}
              onClick={() => open(m.slug)}
              onKeyDown={(e) => e.key === "Enter" && open(m.slug)}
            >
              <td className="nm">
                <b>{m.name}</b>
                <small>{m.type}</small>
              </td>
              {COLUMNS.map(({ key, format }) => (
                <td key={key}>
                  <span className="cell">
                    {format(m[key])}
                    <span className="hb">
                      <i style={{ width: `${(m[key] / Math.max(...MARKETS.map((x) => x[key]))) * 100}%` }} />
                    </span>
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function median(values: number[]) {
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function Scatter({ selected, onSelect }: SelectProps) {
  const W = 760, H = 440, l = 80, r = 30, t = 30, b = 56;
  const iw = W - l - r, ih = H - t - b;
  const px = [6000, 34000], py = [4, 16];
  const X = (v: number) => l + ((v - px[0]) / (px[1] - px[0])) * iw;
  const Y = (v: number) => t + ih - ((v - py[0]) / (py[1] - py[0])) * ih;
  const mp = median(MARKETS.map((m) => m.price));
  const mc = median(MARKETS.map((m) => m.c3));

  const open = (slug: string) => {
    onSelect(slug);
    scrollToProfile();
  };

  return (
    <div className="scatter-wrap">
      <svg className="scatter" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Price per sq ft against 3-year growth">
        {ticks(10000, 30000, 10000).map((v) => (
          <g key={v}>
            <line className="gl" x1={X(v)} x2={X(v)} y1={t} y2={t + ih} />
            <text className="ax" x={X(v)} y={t + ih + 20} textAnchor="middle">{inr(v)}</text>
          </g>
        ))}
        {ticks(4, 16, 4).map((v) => (
          <g key={v}>
            <line className="gl" x1={l} x2={W - r} y1={Y(v)} y2={Y(v)} />
            <text className="ax" x={l - 10} y={Y(v) + 4} textAnchor="end">{v}%</text>
          </g>
        ))}
        <line className="md" x1={X(mp)} x2={X(mp)} y1={t} y2={t + ih} />
        <line className="md" x1={l} x2={W - r} y1={Y(mc)} y2={Y(mc)} />
        <text className="q" x={l + 10} y={t + 16}>LOWER PRICE · HIGHER MOMENTUM</text>
        <text className="q" x={W - r - 10} y={t + 16} textAnchor="end">PREMIUM · HIGHER MOMENTUM</text>
        <text className="q" x={l + 10} y={t + ih - 10}>LOWER PRICE · SLOWER</text>
        <text className="q" x={W - r - 10} y={t + ih - 10} textAnchor="end">PREMIUM · SLOWER</text>
        <text className="axt" x={l + iw / 2} y={H - 8} textAnchor="middle">Average price per sq ft</text>
        <text className="axt" transform={`translate(18 ${t + ih / 2}) rotate(-90)`} textAnchor="middle">
          3-year growth per year
        </text>
        {MARKETS.map((m) => {
          const cx = X(m.price), cy = Y(m.c3);
          const right = cx < W - 170;
          const on = m.slug === selected.slug;
          return (
            <g
              key={m.slug}
              className={on ? "pt on" : "pt"}
              tabIndex={0}
              role="button"
              aria-label={`${m.name}: ${inr(m.price)} per sq ft, ${m.c3}% growth`}
              onClick={() => open(m.slug)}
              onKeyDown={onActivate(() => open(m.slug))}
            >
              <circle cx={cx} cy={cy} r={on ? 10 : 8} />
              <text x={right ? cx + 14 : cx - 14} y={cy + 4} textAnchor={right ? "start" : "end"}>
                {m.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Compare(props: SelectProps) {
  const [view, setView] = useState<"table" | "scatter">("table");
  return (
    <section id="compare">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="eyebrow">All corridors</div>
            <h2>
              Compare every <em className="metal">micro-market.</em>
            </h2>
          </div>
          <div className="cmp-tools">
            <div className="viewseg" role="group" aria-label="Comparison view">
              <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>
                Table
              </button>
              <button type="button" aria-pressed={view === "scatter"} onClick={() => setView("scatter")}>
                Value vs momentum
              </button>
            </div>
          </div>
        </div>
        {/* Both stay mounted so the table keeps its sort order */}
        <div hidden={view !== "table"}>
          <CompareTable {...props} />
        </div>
        <div hidden={view !== "scatter"}>
          <Scatter {...props} />
        </div>
        <p className="disclaimer">Select any corridor to open its profile. Sample figures for design review.</p>
      </div>
    </section>
  );
}

/* ---------- Developer notes (remove before going live) ---------- */

const SAMPLE_RESPONSE = `{ "slug": "dwarka-expressway",
  "name": "Dwarka Expressway",
  "sectors": "Sectors 99–115, 36A, 37D",
  "corridorType": "High-growth corridor",
  "map": { "x": 270, "y": 190 },
  "avgPricePerSqft": 14200, "change1y": 15.1, "cagr3y": 14.5,
  "rentalYield": 3.1, "inventoryMonths": 22,
  "launches12m": 24, "absorptionPct": 68,
  "history": [{ "year": 2021, "value": 7200 }, …],
  "supply": [{ "quarter": "Q3 2025", "launched": 3100, "sold": 2400 }, …],
  "infra": [{ "year": 2024, "label": "…", "status": "done" | "ongoing" | "planned", "source": "…" }],
  "watch": { "positives": ["…"], "risks": ["…"] },
  "listingsCount": 13,
  "asOf": "2026-11-20", "status": "verified" | "pending" | "stale",
  "sources": ["src_registry", "src_hrera"] }`;

function DeveloperNotes() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open]);

  return (
    <>
      {open && (
        <div className="sheet" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="spanel dev" role="dialog" aria-modal="true" aria-labelledby="devTitle">
            <div className="spanel-top">
              <span className="eyebrow">For the development team</span>
              <button ref={closeRef} className="icon-btn" type="button" onClick={() => setOpen(false)} aria-label="Close">
                <svg viewBox="0 0 18 18">
                  <path d="M4 4l10 10M14 4 4 14" />
                </svg>
              </button>
            </div>
            <h2 id="devTitle">/markets backend notes</h2>
            <h3>Endpoints</h3>
            <ul>
              <li><code>GET /api/markets</code> returns every corridor for the map, KPIs and comparison table.</li>
              <li><code>GET /api/markets/:slug</code> returns the full profile: history, quarterly supply, infrastructure and watch-list.</li>
              <li>The selected corridor lives in the URL (<code>/markets#dwarka-expressway</code>) so profiles are shareable and indexable. This demo uses <code>#slug</code>.</li>
            </ul>
            <pre>{SAMPLE_RESPONSE}</pre>
            <h3>Rules</h3>
            <ul>
              <li>Only research-desk approved figures are returned. Each field group keeps its own source and as-of date.</li>
              <li>Infrastructure milestones need an official source (notification, tender or authority release) before publishing.</li>
              <li><code>listingsCount</code> comes from the listings table so the “See projects” button stays accurate.</li>
              <li>Map positions are schematic coordinates stored per corridor, not GPS points.</li>
            </ul>
          </div>
        </div>
      )}
      <button className="dev-fab" type="button" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 16 16">
          <path d="M5 4 1 8l4 4M11 4l4 4-4 4" />
        </svg>
        Developer notes
      </button>
    </>
  );
}

const STEPS = [
  ["Fetched from approved sources", "RERA filings, registered conveyance deeds, official infrastructure notices and developer disclosures."],
  ["Checked by our research desk", "An analyst verifies each figure and a second reviewer approves it before it is published."],
  ["Published with source and date", "Every number carries its as-of date. Figures past their freshness window are flagged as stale."],
];

export default function MarketsPage() {
  const [selected, select] = useSelectedMarket();

  return (
    <div className="nm-markets">
      <main id="top">
        <div className="page-head">
          <div className="wrap ph-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span aria-current="page">Markets</span>
              </nav>
              <div className="eyebrow">Market intelligence · Gurgaon</div>
              <h1>
                Gurgaon, <em className="metal">corridor by corridor.</em>
              </h1>
              <p className="lead">
                Where prices are moving, how much is being built, what infrastructure is coming and what could go wrong.
                Pick a corridor on the map to see its full profile.
              </p>
            </div>
            <div>
              <Kpis />
              <p className="sample">
                <i />
                Sample figures for design review. Live figures appear after research-desk verification.
              </p>
            </div>
          </div>
        </div>

        <section id="explore">
          <div className="wrap">
            <div className="explore">
              <div className="mapbox">
                <CorridorMap selected={selected} onSelect={select} />
                <div className="legend">
                  <span>3-yr growth</span>
                  <span className="ramp" />
                  <span>higher</span>
                </div>
                <div className="map-note">Schematic, not to scale</div>
              </div>
              <Summary selected={selected} onSelect={select} />
            </div>
          </div>
        </section>

        <Profile market={selected} />
        <Compare selected={selected} onSelect={select} />

        <section className="band" id="method">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="eyebrow">How market data is published</div>
                <h2>
                  No figure goes live <em className="metal">unchecked.</em>
                </h2>
              </div>
            </div>
            <div className="steps">
              {STEPS.map(([title, text], i) => (
                <div key={title}>
                  <b>{i + 1}</b>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="disclaimer">
              Growth figures describe the past and are not a forecast. Projected appreciation for individual projects is
              shown as a range with its assumptions in each Builder Report Card. Nothing on this page is investment
              advice.
            </p>
          </div>
        </section>
      </main>

      <DeveloperNotes />
    </div>
  );
}
