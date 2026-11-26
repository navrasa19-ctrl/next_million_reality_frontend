import { LayerScores } from '@/types';

export type Verification = "verified" | "pending" | "stale";
export type Status = "uc" | "ready";
export type Grade = "A" | "B" | "C" | "D";
export type Layer = "Builder" | "Price" | "RERA" | "Market" | "Investment" | "Digital";

export type Project = {
  slug: string;
  id: string;
  name: string;
  developer: string;
  builderId: string;
  builderName: string;
  market: string;
  marketName: string;
  marketSlug: string;
  sector: string;
  status: Status;
  /** "YYYY-MM", or "" when ready to move */
  possession: string;
  pricePerSqft: number;
  pricePerSqFt: number;
  /** Budget range in ₹ crore */
  minCr: number;
  maxCr: number;
  budgetBand: string;
  unitTypes: string;
  bhk: number[];
  score: number;
  grade: Grade;
  /** Projected appreciation per year (%) */
  lo: number;
  base: number;
  hi: number;
  scenarios: {
    conservative: number;
    base: number;
    optimistic: number;
  };
  verification: Verification;
  /** "YYYY-MM-DD", or "" when pending */
  asOf: string;
  commercial: boolean;
  layers: Record<Layer, number>;
  layerScores: LayerScores;
  reraNumber: string;
  launchDate: string;
  assumptions: string;
  summary: string;
  risk?: string;
  riskFlags: string[];
  evidenceChecklist: string[];
  dataSources: Array<{
    name: string;
    asOf: string;
    url: string;
  }>;
};

type Row = [
  string, string, string, string, string, Status, string, number, number, number,
  number[], number, number, number, number, Verification, string, boolean,
];

// Fictional sample data for design review. Replace with your API response.
const ROWS: Row[] = [
  ['aranya-heights','Aranya Heights','Northstar Habitat','Dwarka Expressway','Sector 106','uc','2028-12',14500,1.25,2.10,[2,3],78,4,7,10,'verified','2026-11-18',false],
  ['meadowline-residences','Meadowline Residences','Cedarstone Developers','Golf Course Extension','Sector 63','ready','',18200,1.80,3.40,[3,4],84,3,6,8.5,'verified','2026-11-12',true],
  ['summit-court','Summit Court','Elmcrest Estates','SPR Corridor','Sector 70','uc','2028-09',12600,1.10,2.25,[2,3,4],81,3.5,6.5,9,'pending','',false],
  ['orbit-greens','Orbit Greens','Asterline Realty','New Gurgaon','Sector 89','uc','2029-06',9200,0.78,1.35,[2,3],66,2,5.5,9,'verified','2026-11-09',true],
  ['the-terraces','The Terraces','Juniper Urban','Sector 54','Sector 54','ready','',24600,2.60,4.80,[3,4],73,2.5,5,7.5,'stale','2026-07-30',false],
  ['springfield-park','Springfield Park','Blueoak Living','Sohna Road','Sector 33','uc','2029-03',10800,0.95,1.65,[2,3],59,1.5,4.5,8,'pending','',false],
  ['lumen-towers','Lumen Towers','Northstar Habitat','Dwarka Expressway','Sector 111','uc','2028-06',13900,1.40,2.60,[3,4],80,4,7.5,10.5,'verified','2026-11-20',false],
  ['banyan-crest','Banyan Crest','Cedarstone Developers','SPR Corridor','Sector 72','uc','2029-12',15200,2.10,3.90,[3,4],77,3,6.5,9.5,'pending','',true],
  ['willowbrook','Willowbrook','Blueoak Living','New Gurgaon','Sector 92','ready','',8600,0.70,1.20,[2,3],62,2,4.5,7,'verified','2026-11-02',false],
  ['aurelia-one','Aurelia One','Elmcrest Estates','Golf Course Extension','Sector 65','uc','2028-03',21500,3.20,5.60,[4],86,3,6,8,'verified','2026-11-15',false],
  ['kestrel-point','Kestrel Point','Asterline Realty','Sohna Road','Sector 35','uc','2028-12',9800,0.85,1.50,[2,3],55,1,4,7.5,'stale','2026-08-14',false],
  ['hazelwood-enclave','Hazelwood Enclave','Juniper Urban','Dwarka Expressway','Sector 104','ready','',12800,1.20,2.00,[2,3],74,3,5.5,8,'verified','2026-11-06',true]
];

const DEVELOPER_IDS: Record<string, string> = {
  'Northstar Habitat': 'northstar-habitat',
  'Cedarstone Developers': 'cedarstone-developers',
  'Elmcrest Estates': 'elmcrest-estates',
  'Asterline Realty': 'asterline-realty',
  'Juniper Urban': 'juniper-urban',
  'Blueoak Living': 'blueoak-living',
};

const MARKET_SLUG_MAP: Record<string, string> = {
  'Dwarka Expressway': 'dwarka-expressway',
  'Golf Course Extension': 'golf-course-extension',
  'SPR Corridor': 'spr-corridor',
  'New Gurgaon': 'new-gurgaon',
  'Sector 54': 'sector-54',
  'Sohna Road': 'sohna-road',
};

const EXTRA_PROJECT_DETAILS: Record<string, Partial<Project>> = {
  'aranya-heights': {
    reraNumber: 'HRERA-GGM-DEMO-001',
    launchDate: 'Feb 2024',
    assumptions: 'Assumes completion of Sector 88 arterial link by Q3 2027 and stable commercial office absorption along the expressway.',
    summary: 'A mid-to-premium residential project profile demonstrating verified evidence and rigorous absorption assumptions.',
    risk: 'Possession timeline and final specifications require independent verification.',
    riskFlags: [
      'Internal sector road widening currently pending municipal land transfer',
      'Phase 2 tower launches may create localized temporary supply overhang',
      'Contractor changes noted in Q1 2025 RERA progress report'
    ],
    evidenceChecklist: [
      'RERA approved escrow bank account verified (HDFC Bank nodal account)',
      'Environmental Clearance (EC) granted by Haryana SEIAA in Nov 2023',
      'Structure completed up to 14th floor across Towers A, B, and C as of Oct 2026',
      'No encumbrances recorded on parent parcel in Tehsildar deed records'
    ],
    dataSources: [
      { name: 'Haryana RERA Portal (hrera.gov.in)', asOf: '14 Oct 2026', url: 'https://haryanarera.gov.in' },
      { name: 'NextMillion Field Survey & Drone Audit', asOf: '22 Oct 2026', url: '#' },
      { name: 'Sub-Registrar Registered Deed Registry', asOf: '01 Oct 2026', url: '#' }
    ]
  },
  'meadowline-residences': {
    reraNumber: 'HRERA-GGM-DEMO-002',
    launchDate: 'Mar 2021',
    assumptions: 'Ready inventory commanding premium rental yields of 4.2% from corporate tenants; appreciation driven by mature civic infrastructure.',
    summary: 'A ready-home profile illustrating strong composite scoring with verified occupancy certifications.',
    risk: 'Actual transaction prices, maintenance costs and occupancy should be checked.',
    riskFlags: [
      'Higher entry barrier per sq ft leaves limited scope for rapid speculative multiples',
      'Maintenance charges benchmarked at upper tier (₹5.2/sq ft/month)',
      'Secondary market resale transfer charges regulated strictly by RWA'
    ],
    evidenceChecklist: [
      'Full Occupation Certificate (OC) granted for all 5 towers in March 2025',
      'Sub-registrar conveyance deeds actively being executed for over 380 owners',
      'Dedicated substation operational; no reliance on diesel genset baseline power',
      'Zero complaints pending before Haryana RERA Adjudicating Officer'
    ],
    dataSources: [
      { name: 'Haryana RERA Final Compliance Filing', asOf: '10 Oct 2026', url: 'https://haryanarera.gov.in' },
      { name: 'Registered Sale Deeds Index II', asOf: '18 Oct 2026', url: '#' },
      { name: 'RWA Financial & Maintenance Audit 2026', asOf: '01 Sep 2026', url: '#' }
    ]
  },
  'summit-court': {
    reraNumber: 'HRERA-GGM-DEMO-006',
    launchDate: 'Jan 2024',
    assumptions: 'Benefit from upcoming SPR elevated flyover and immediate adjacency to Sector 71 commercial IT campuses.',
    summary: 'A flagship corridor project demonstrating a high empirical score while retaining explicit caveats.',
    risk: 'Infrastructure completion dates and current construction progress should be confirmed.',
    riskFlags: [
      'SPR elevated corridor construction may generate acoustic and dust disruption through 2027',
      'High proportion of 2 BHK units may affect long-term exclusive luxury profile'
    ],
    evidenceChecklist: [
      'Escrow account audited with 70% retention maintained strictly for construction costs',
      'Tower structural work pacing 2 months ahead of initial schedule',
      'Clear title certified by leading national law firm',
      'Water and sewage connection sanction letters in place from GMDA'
    ],
    dataSources: [
      { name: 'Haryana RERA Compliance Records', asOf: '12 Oct 2026', url: 'https://haryanarera.gov.in' },
      { name: 'NextMillion Engineering Progress Audit', asOf: '20 Oct 2026', url: '#' }
    ]
  },
  'orbit-greens': {
    reraNumber: 'HRERA-GGM-DEMO-003',
    launchDate: 'Aug 2023',
    assumptions: 'Value-oriented proposition dependent on GMDA master stormwater line installation and commercial expansion in Sectors 89 & 90.',
    summary: 'A value-oriented project profile for demonstrating rigorous micro-market modeling.',
    risk: 'Early-stage delivery, local infrastructure timing and resale liquidity are key diligence items.',
    riskFlags: [
      'Possession timeline revised once from Dec 2028 to Jun 2029 with RERA consent',
      'Public transport connectivity requires last-mile e-rickshaw or shared auto dependency',
      'Developer active debt load higher than sector median'
    ],
    evidenceChecklist: [
      'Quarterly progress reports submitted up to Q2 2026 on HRERA portal',
      'RERA approved sanctioned layout drawings accessible online',
      'Excavation and podium structure completed across all 4 towers',
      'No penal orders issued under Section 63 of RERA Act'
    ],
    dataSources: [
      { name: 'HRERA Quarterly Audit Filings', asOf: '05 Oct 2026', url: 'https://haryanarera.gov.in' },
      { name: 'Ground Price Check (4 Local Independent Brokers)', asOf: '19 Oct 2026', url: '#' }
    ]
  },
  'the-terraces': {
    reraNumber: 'HRERA-GGM-DEMO-004',
    launchDate: 'Oct 2020',
    assumptions: 'High baseline pricing caps percentage appreciation; stability guaranteed by unmatched neighborhood pedigree and high Aravali view premium.',
    summary: 'An established-neighbourhood profile showing how price context and return assumptions are modeled.',
    risk: 'Premium entry pricing can affect future returns; compare actual closed transactions.',
    riskFlags: [
      'Premium entry benchmark leaves narrow margin of error for capital growth',
      'Limited secondary transactions make price discovery slow and broker-dependent',
      'Older lift and mechanical equipment warranty transitions under RWA review'
    ],
    evidenceChecklist: [
      'Full Occupation Certificate (OC) issued in 2024',
      'Clear non-forest land status confirmed under Supreme Court Aravali guidelines',
      'Sub-registrar deeds actively verified',
      'Low density: only 140 families across 4.2 acres'
    ],
    dataSources: [
      { name: 'Sub-Registrar Registered Conveyance Register', asOf: '11 Oct 2026', url: '#' },
      { name: 'DTCP Haryana Zonal Land Masterplan', asOf: '15 Aug 2026', url: '#' }
    ]
  },
  'springfield-park': {
    reraNumber: 'HRERA-GGM-DEMO-005',
    launchDate: 'Nov 2023',
    assumptions: 'High uncertainty band due to slower infrastructure expansion in South of Gurgaon; dependent on industrial park job growth.',
    summary: 'A project with a more cautious sample score, demonstrating risk-forward presentation.',
    risk: 'Builder delivery record, commute assumptions and competing supply need careful review.',
    riskFlags: [
      'Milestone construction progress behind RERA projected chart by 5 months',
      'Customer forum grievance filed regarding delayed clubhouse foundation excavation',
      'Sewage treatment plant clearance currently under renewal with HSPCB'
    ],
    evidenceChecklist: [
      'HRERA registration active with validity up to Dec 2029',
      'Title search report available from builder; subject to right-of-way easement',
      '3 towers at 5th floor slab; 2 towers still at podium level'
    ],
    dataSources: [
      { name: 'Haryana RERA Public Grievance Database', asOf: '24 Oct 2026', url: 'https://haryanarera.gov.in' },
      { name: 'NextMillion Engineering Site Audit', asOf: '21 Oct 2026', url: '#' }
    ]
  }
};

export const PROJECTS: Project[] = ROWS.map((r, i) => {
  const slug = r[0];
  const name = r[1];
  const developer = r[2];
  const market = r[3];
  const sector = r[4];
  const status: Status = r[5];
  const possession = r[6];
  const pricePerSqft = r[7];
  const minCr = r[8];
  const maxCr = r[9];
  const bhk = r[10];
  const score = r[11];
  const lo = r[12];
  const base = r[13];
  const hi = r[14];
  const verification: Verification = r[15];
  const asOf = r[16];
  const commercial = r[17];

  const grade: Grade = score >= 80 ? "A" : score >= 65 ? "B" : score >= 50 ? "C" : "D";

  // Sample layer scores derived from the total
  const layerVal = (k: number) => Math.max(40, Math.min(96, score + ((i * 7 + k * 13) % 17) - 8));
  const layers: Record<Layer, number> = {
    Builder: layerVal(1),
    Price: layerVal(2),
    RERA: layerVal(3),
    Market: layerVal(4),
    Investment: layerVal(5),
    Digital: layerVal(6),
  };

  const layerScores: LayerScores = {
    builder: layers.Builder,
    price: layers.Price,
    rera: layers.RERA,
    market: layers.Market,
    investment: layers.Investment,
    digital: layers.Digital,
  };

  const budgetText = (min: number, max: number) => {
    const n = (v: number) => (v < 1 ? String(Math.round(v * 100)) : v.toFixed(2).replace(/\.?0+$/, ''));
    if (min >= 1) return `₹${n(min)}–${n(max)} Cr`;
    if (max < 1) return `₹${n(min)}–${n(max)} L`;
    return `₹${n(min)} L–${n(max)} Cr`;
  };

  const extra = EXTRA_PROJECT_DETAILS[slug] || {
    reraNumber: `HRERA-GGM-2024-${100 + i}`,
    launchDate: 'Jan 2024',
    assumptions: `Appreciation modeled based on corridor transit deliveries and regional demand indicators for ${market}.`,
    summary: `${name} is an active residential development in ${sector}, ${market}, monitored under NextMillion's six-layer diligence standard.`,
    risk: 'Independent verification advised for site delivery milestones and final deed execution.',
    riskFlags: [
      `Infrastructure timeline for ${sector} dependent on GMDA municipal sanction`,
      'Price realization indexed against corridor benchmark supply'
    ],
    evidenceChecklist: [
      'HRERA project registration verified and active',
      'Escrow bank account compliance documented',
      'Parent parcel title documents reviewed'
    ],
    dataSources: [
      { name: 'HRERA Public Compliance Records', asOf: asOf || 'Oct 2026', url: 'https://haryanarera.gov.in' },
      { name: 'NextMillion Market Ground Survey', asOf: asOf || 'Oct 2026', url: '#' }
    ]
  };

  return {
    slug,
    id: slug,
    name,
    developer,
    builderId: DEVELOPER_IDS[developer] || developer.toLowerCase().replace(/\s+/g, '-'),
    builderName: developer,
    market,
    marketName: market,
    marketSlug: MARKET_SLUG_MAP[market] || market.toLowerCase().replace(/\s+/g, '-'),
    sector,
    status,
    possession: possession || (status === 'ready' ? 'Ready to move' : 'Dec 2028'),
    pricePerSqft,
    pricePerSqFt: pricePerSqft,
    minCr,
    maxCr,
    budgetBand: budgetText(minCr, maxCr),
    unitTypes: `${bhk.join(' & ')} BHK`,
    bhk,
    score,
    grade,
    lo,
    base,
    hi,
    scenarios: {
      conservative: lo,
      base,
      optimistic: hi,
    },
    verification,
    asOf,
    commercial,
    layers,
    layerScores,
    reraNumber: extra.reraNumber || `HRERA-GGM-${200 + i}`,
    launchDate: extra.launchDate || 'Jan 2024',
    assumptions: extra.assumptions || `Corridor absorption modeled under baseline municipal expansion.`,
    summary: extra.summary || `${name} in ${sector}, ${market}.`,
    risk: extra.risk,
    riskFlags: extra.riskFlags || [],
    evidenceChecklist: extra.evidenceChecklist || [],
    dataSources: extra.dataSources || []
  };
});

/** Maps the ?market= slug used by the Markets page to a market name. */
export const MARKET_SLUGS: Record<string, string> = {
  "dwarka-expressway": "Dwarka Expressway",
  "golf-course-road": "Golf Course Road",
  "golf-course-extension": "Golf Course Extension",
  spr: "SPR Corridor",
  "new-gurgaon": "New Gurgaon",
  "sohna-road": "Sohna Road",
  sohna: "Sohna",
  "old-gurgaon": "Old Gurgaon",
  "sector-54": "Sector 54",
};
