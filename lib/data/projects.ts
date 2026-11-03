import { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: 'aranya-heights',
    name: 'Aranya Heights',
    slug: 'aranya-heights',
    builderId: 'northstar-habitat',
    builderName: 'Northstar Habitat',
    marketSlug: 'dwarka-expressway',
    marketName: 'Dwarka Expressway',
    status: 'Under construction',
    pricePerSqFt: 14500,
    score: 78,
    grade: 'B',
    budgetBand: '₹1.25–2.10 Cr',
    unitTypes: '2 & 3 BHK',
    reraNumber: 'HRERA-GGM-REP-2024-0412',
    possession: 'Dec 2028',
    launchDate: 'Feb 2024',
    scenarios: {
      conservative: 4.0,
      base: 7.0,
      optimistic: 10.0
    },
    assumptions: 'Assumes completion of Sector 88 arterial link by Q3 2027 and stable commercial office absorption along the expressway.',
    summary: 'A 14-acre gated development featuring 6 high-rise towers in Sector 104 with direct 60-meter sector road access to Dwarka Expressway.',
    layerScores: {
      builder: 76,
      price: 81,
      rera: 82,
      market: 80,
      investment: 77,
      digital: 72
    },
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
  {
    id: 'meadowline-residences',
    name: 'Meadowline Residences',
    slug: 'meadowline-residences',
    builderId: 'cedarstone-developers',
    builderName: 'Cedarstone Developers',
    marketSlug: 'golf-course-extension',
    marketName: 'Golf Course Extension',
    status: 'Ready',
    pricePerSqFt: 18200,
    score: 84,
    grade: 'A',
    budgetBand: '₹1.80–3.40 Cr',
    unitTypes: '3 & 4 BHK',
    reraNumber: 'HRERA-GGM-REP-2021-0189',
    possession: 'Ready to move',
    launchDate: 'Mar 2021',
    scenarios: {
      conservative: 3.0,
      base: 6.0,
      optimistic: 8.5
    },
    assumptions: 'Ready inventory commanding premium rental yields of 4.2% from corporate tenants; appreciation driven by mature civic infrastructure.',
    summary: 'Low-density ready-to-move luxury community spanning 18 acres in Sector 63 with full OC, operational 45,000 sq ft clubhouse, and 82% occupancy.',
    layerScores: {
      builder: 88,
      price: 82,
      rera: 89,
      market: 85,
      investment: 78,
      digital: 82
    },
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
  {
    id: 'orbit-greens',
    name: 'Orbit Greens',
    slug: 'orbit-greens',
    builderId: 'asterline-realty',
    builderName: 'Asterline Realty',
    marketSlug: 'new-gurgaon',
    marketName: 'New Gurgaon',
    status: 'Under construction',
    pricePerSqFt: 9200,
    score: 66,
    grade: 'B',
    budgetBand: '₹78 L–1.35 Cr',
    unitTypes: '2 & 3 BHK',
    reraNumber: 'HRERA-GGM-REP-2023-0590',
    possession: 'Jun 2029',
    launchDate: 'Aug 2023',
    scenarios: {
      conservative: 2.0,
      base: 5.5,
      optimistic: 9.0
    },
    assumptions: 'Value-oriented proposition dependent on GMDA master stormwater line installation and commercial expansion in Sectors 89 & 90.',
    summary: 'Affordable luxury mid-density development in Sector 89 offering accessible entry pricing for first-time buyers and long-term rental investors.',
    layerScores: {
      builder: 65,
      price: 74,
      rera: 68,
      market: 69,
      investment: 63,
      digital: 57
    },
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
  {
    id: 'summit-court',
    name: 'Summit Court',
    slug: 'summit-court',
    builderId: 'elmcrest-estates',
    builderName: 'Elmcrest Estates',
    marketSlug: 'spr-corridor',
    marketName: 'SPR Corridor',
    status: 'Under construction',
    pricePerSqFt: 12600,
    score: 81,
    grade: 'A',
    budgetBand: '₹1.10–2.25 Cr',
    unitTypes: '2, 3 & 4 BHK',
    reraNumber: 'HRERA-GGM-REP-2024-0331',
    possession: 'Sep 2028',
    launchDate: 'Jan 2024',
    scenarios: {
      conservative: 3.5,
      base: 6.5,
      optimistic: 9.0
    },
    assumptions: 'Benefit from upcoming SPR elevated flyover and immediate adjacency to Sector 71 commercial IT campuses.',
    summary: 'A 10.5-acre condominium project in Sector 70 featuring modern curtain-wall architecture, 3-tier clubhouse amenities, and high construction pace.',
    layerScores: {
      builder: 84,
      price: 79,
      rera: 86,
      market: 82,
      investment: 79,
      digital: 76
    },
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
  {
    id: 'the-terraces-sector-54',
    name: 'The Terraces at Sector 54',
    slug: 'the-terraces-sector-54',
    builderId: 'juniper-urban',
    builderName: 'Juniper Urban',
    marketSlug: 'sector-54',
    marketName: 'Sector 54',
    status: 'Ready',
    pricePerSqFt: 24600,
    score: 73,
    grade: 'B',
    budgetBand: '₹2.60–4.80 Cr',
    unitTypes: '3 & 4 BHK',
    reraNumber: 'HRERA-GGM-REP-2020-0092',
    possession: 'Ready to move',
    launchDate: 'Oct 2020',
    scenarios: {
      conservative: 2.5,
      base: 5.0,
      optimistic: 7.5
    },
    assumptions: 'High baseline pricing caps percentage appreciation; stability guaranteed by unmatched neighborhood pedigree and high Aravali view premium.',
    summary: 'Boutique condominium development nestled beside the Aravali biodiversity reserve in Sector 54, offering immediate occupancy and private terrace units.',
    layerScores: {
      builder: 78,
      price: 68,
      rera: 77,
      market: 84,
      investment: 64,
      digital: 67
    },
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
  {
    id: 'springfield-park',
    name: 'Springfield Park',
    slug: 'springfield-park',
    builderId: 'blueoak-living',
    builderName: 'Blueoak Living',
    marketSlug: 'sohna-road',
    marketName: 'Sohna Road',
    status: 'Under construction',
    pricePerSqFt: 10800,
    score: 59,
    grade: 'C',
    budgetBand: '₹95 L–1.65 Cr',
    unitTypes: '2 & 3 BHK',
    reraNumber: 'HRERA-GGM-REP-2023-0477',
    possession: 'Mar 2029',
    launchDate: 'Nov 2023',
    scenarios: {
      conservative: 1.5,
      base: 4.5,
      optimistic: 8.0
    },
    assumptions: 'High uncertainty band due to slower infrastructure expansion in South of Gurgaon; dependent on industrial park job growth.',
    summary: 'Suburban township project offering golf-view mid-rise apartments along Sohna Road with extensive landscape reserves and sports academies.',
    layerScores: {
      builder: 56,
      price: 64,
      rera: 62,
      market: 61,
      investment: 54,
      digital: 57
    },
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
];

