import { MicroMarket } from '@/types';

export const MICRO_MARKETS: MicroMarket[] = [
  {
    id: 'dwarka-expressway',
    name: 'Dwarka Expressway',
    slug: 'dwarka-expressway',
    currentAvgPrice: 14500,
    priceChange1Y: 14.8,
    status: 'Verified',
    asOfDate: 'Oct 2026',
    sourceName: 'Haryana RERA Quarterly Disclosures & Registered Deeds Feed',
    sourceUrl: 'https://haryanarera.gov.in',
    summary: 'High-velocity arterial corridor linking Delhi with Gurgaon. Heavy institutional interest, prominent Grade-A launches, and rapid cloverleaf connectivity maturation.',
    infrastructureHighlights: [
      'Operational 8-lane grade-separated access-controlled expressway',
      'Global City junction master planning approved by HSIIDC',
      'Direct link to Indira Gandhi International Airport Terminal 3 in under 18 mins',
      'Sector 88–95 commercial buffer zone planned with metro corridor alignment'
    ],
    supplyStatus: 'High ongoing inventory (approx. 24,000 units underway; 42% delivered in last 36 months)',
    topProjects: ['Aranya Heights', 'Sobha City', 'Godrej Meridian', 'Hero Homes']
  },
  {
    id: 'golf-course-extension',
    name: 'Golf Course Extension',
    slug: 'golf-course-extension',
    currentAvgPrice: 18200,
    priceChange1Y: 11.2,
    status: 'Verified',
    asOfDate: 'Oct 2026',
    sourceName: 'Haryana Sub-Registrar Benchmark & Ground Audit Records',
    sourceUrl: 'https://haryanarera.gov.in',
    summary: 'The premier luxury residential stretch following Golf Course Road. Mature commercial hubs, high rental yields among MNC executives, and top-tier builder presence.',
    infrastructureHighlights: [
      'Signal-free corridor widening nearing completion towards Sector 56',
      'Rapid Metro phase extension DPR submitted for Sector 55–65 route',
      'Direct arterial link to Cyber City via Golf Course Road in 12–15 mins',
      'Established social infrastructure: schools (Heritage, St. Xavier) and hospitals (Artemis, Fortis)'
    ],
    supplyStatus: 'Moderately constrained; focus shifting to ultra-luxury redevelopment and penthouses',
    topProjects: ['Meadowline Residences', 'M3M Golfestate', 'Trump Tower', 'AIPL Joy District']
  },
  {
    id: 'new-gurgaon',
    name: 'New Gurgaon',
    slug: 'new-gurgaon',
    currentAvgPrice: 9200,
    priceChange1Y: 8.6,
    status: 'Verified',
    asOfDate: 'Oct 2026',
    sourceName: 'Department of Town and Country Planning (DTCP) Registry',
    sourceUrl: 'https://haryanarera.gov.in',
    summary: 'Emerging mid-market hub across Sectors 81–95 with direct access to NH-48 and Dwarka Expressway. High affordability index and long-term end-user absorption.',
    infrastructureHighlights: [
      'KMP Expressway interchange operational at Manesar node',
      'Cloverleaf connectivity connecting SPR, CPR, and Dwarka Expressway',
      'Multiple regional retail centres operational in Sectors 83 & 84',
      'Pataudi Road 4-laning progress unlocking secondary commuter belts'
    ],
    supplyStatus: 'Large inventory base; wide variation in builder execution track record',
    topProjects: ['Orbit Greens', 'DLF Ultima', 'Vipul Lavanya', 'Bestech Park View']
  },
  {
    id: 'spr-corridor',
    name: 'SPR Corridor',
    slug: 'spr-corridor',
    currentAvgPrice: 12600,
    priceChange1Y: 13.4,
    status: 'Verified',
    asOfDate: 'Oct 2026',
    sourceName: 'Haryana Infrastructure Development Board Field Checks',
    sourceUrl: 'https://haryanarera.gov.in',
    summary: 'Southern Peripheral Road serves as the pivotal bridge between Golf Course Extension and NH-48. Marked by high commercial growth and Grade-A office leasing.',
    infrastructureHighlights: [
      'SPR revamp into a 6-lane elevated transit route with green buffer zones',
      'Direct link to Sohna Elevated Road reducing trip to Rajiv Chowk to 8 mins',
      'Large Grade-A office campuses housing Fortune 500 tech & finance hubs',
      'Proximity to upcoming ISBT and regional multimodal logistics node'
    ],
    supplyStatus: 'Balanced supply with rising luxury launch announcements in Sectors 70–73',
    topProjects: ['Summit Court', 'Tata Primanti', 'Elan The Presidential', 'Whiteland Aspen']
  },
  {
    id: 'sector-54',
    name: 'Sector 54',
    slug: 'sector-54',
    currentAvgPrice: 24600,
    priceChange1Y: 9.1,
    status: 'Verified',
    asOfDate: 'Oct 2026',
    sourceName: 'Gurgaon Registry Portal & Verified Closed Transactions',
    sourceUrl: 'https://haryanarera.gov.in',
    summary: 'Flagship established super-luxury belt alongside Golf Course Road. Mature green cover, Aravali views, Rapid Metro access, and ultra-high-net-worth residency.',
    infrastructureHighlights: [
      'Sector 54 Chowk Rapid Metro Station within 300m walking radius',
      'Underground cabling, integrated stormwater drainage, and 24/7 power backup hubs',
      'Direct access to DLF Golf and Country Club and Horizon Centre business towers',
      'Zero new land parcels; strictly secondary market and exclusive bespoke rebuilds'
    ],
    supplyStatus: 'Severely limited supply; price dynamics driven by rare resale opportunities',
    topProjects: ['The Terraces at Sector 54', 'DLF The Crest', 'DLF The Belaire', 'Suncity Heights']
  },
  {
    id: 'sohna-road',
    name: 'Sohna Road',
    slug: 'sohna-road',
    currentAvgPrice: 10800,
    priceChange1Y: 7.9,
    status: 'Verified',
    asOfDate: 'Oct 2026',
    sourceName: 'Gurgaon District Land Records & RERA Status Tracker',
    sourceUrl: 'https://haryanarera.gov.in',
    summary: 'Southern growth corridor connecting Subhash Chowk to Sohna town. Elevated highway connectivity, industrial and university ecosystems, and mixed-use developments.',
    infrastructureHighlights: [
      'Sohna Elevated Expressway operational, bypassing local congestion bottlenecks',
      'IMT Sohna industrial expansion and electronics manufacturing hub',
      'Delhi–Mumbai Expressway feeder connectivity within 20 mins',
      'Well-anchored commercial complexes, schools (GD Goenka, Pathways), and healthcare'
    ],
    supplyStatus: 'Substantial township inventory; due diligence essential on builder delivery timelines',
    topProjects: ['Springfield Park', 'Central Park Resorts', 'Eldeco Accolade', 'Ashiana Mulberry']
  }
];

