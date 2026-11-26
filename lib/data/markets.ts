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

export type InfraStatus = "done" | "ongoing" | "planned";

export type Market = {
  slug: string;
  name: string;
  sectors: string;
  type: string;
  /** Schematic map position, not GPS */
  x: number;
  y: number;
  /** Average price per sq ft (INR) */
  price: number;
  /** 1-year change (%) */
  c1: number;
  /** 3-year growth per year (%) */
  c3: number;
  /** Gross rental yield (%) */
  yld: number;
  /** Unsold inventory (months) */
  inv: number;
  /** New launches, last 12 months */
  launch: number;
  /** Absorption, last 12 months (%) */
  abs: number;
  /** Number of projects in Listings (0 = none) */
  list: number;
  desc: string;
  /** Price per sq ft, one value per entry in YEARS */
  hist: number[];
  /** [launched, sold], one pair per entry in QUARTERS */
  sup: [number, number][];
  infra: [number, string, InfraStatus][];
  pos: string[];
  neg: string[];
};

export const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
export const QUARTERS = ["Q2 25", "Q3 25", "Q4 25", "Q1 26", "Q2 26", "Q3 26"];

export const MARKETS: Market[] = [
 {slug:'golf-course-road',name:'Golf Course Road',sectors:'Sectors 42, 43, 53, 54',type:'Established luxury',x:640,y:205,price:32000,c1:9.4,c3:10.1,yld:2.6,inv:14,launch:6,abs:74,list:0,
  desc:'Gurgaon’s most established address, with limited land and a steady premium for ready, branded towers.',
  hist:[19800,21000,23400,26100,29300,32000],sup:[[600,520],[420,460],[800,610],[300,380],[540,500],[700,640]],
  infra:[[2023,'Golf Course Road underpasses fully open','done'],[2026,'Metro connectivity upgrades','ongoing'],[2028,'Last-mile mobility plan','planned']],
  pos:['Scarce land keeps new supply low','Strong rental demand from senior professionals'],neg:['Entry price limits upside percentage','Older towers face maintenance and redevelopment questions']},
 {slug:'golf-course-extension',name:'Golf Course Extension',sectors:'Sectors 58–66',type:'Ultra-luxury corridor',x:600,y:350,price:19500,c1:11.6,c3:12.8,yld:2.9,inv:19,launch:14,abs:69,list:0,
  desc:'The extension of Golf Course Road, now home to the city’s flagship luxury launches and grade-A offices.',
  hist:[9400,10600,12300,14800,17500,19500],sup:[[1800,1300],[2200,1500],[1500,1450],[2600,1700],[1900,1600],[2400,1800]],
  infra:[[2024,'Signal-free stretches completed','done'],[2026,'Commercial hubs in Sectors 62–65','ongoing'],[2029,'Proposed metro corridor','planned']],
  pos:['Deep pool of branded developers','Office supply supports end-user demand'],neg:['Heavy luxury supply pipeline','Price per sq ft already near Golf Course Road levels in places']},
 {slug:'dwarka-expressway',name:'Dwarka Expressway',sectors:'Sectors 99–115, 36A, 37D',type:'High-growth corridor',x:270,y:190,price:14200,c1:15.1,c3:14.5,yld:3.1,inv:22,launch:24,abs:68,list:13,
  desc:'The corridor linking Dwarka in Delhi to NH-48, with airport access and the city’s largest new-launch pipeline.',
  hist:[7200,7900,9300,11100,12900,14200],sup:[[3100,2400],[3800,2600],[2900,2700],[4200,2900],[3600,3000],[4400,3100]],
  infra:[[2024,'Expressway open end to end','done'],[2026,'Social infrastructure in new sectors','ongoing'],[2030,'Proposed metro link','planned']],
  pos:['Direct access to the airport and Delhi','Large schools, hospitals and retail now operational'],neg:['Highest launch volume in the city','Delivery records vary widely between developers']},
 {slug:'spr',name:'Southern Peripheral Road',sectors:'Sectors 68–75',type:'Inflection hub',x:400,y:405,price:15800,c1:10.4,c3:11.2,yld:3.0,inv:20,launch:11,abs:64,list:0,
  desc:'The connector between Golf Course Extension and NH-48, with new flyovers and growing commercial towers.',
  hist:[8700,9500,10700,12300,14400,15800],sup:[[1400,950],[1700,1100],[1200,1050],[1900,1200],[1500,1250],[1800,1300]],
  infra:[[2023,'Key flyovers opened','done'],[2026,'Cloverleaf junction work','ongoing'],[2028,'Commercial corridor build-out','planned']],
  pos:['Connects two strong corridors','Rising office and retail presence'],neg:['Construction disruption during flyover works','Some sectors still lack mature social infrastructure']},
 {slug:'new-gurgaon',name:'New Gurgaon',sectors:'Sectors 76–95',type:'End-user community',x:170,y:360,price:10800,c1:8.9,c3:9.4,yld:3.4,inv:17,launch:18,abs:71,list:18,
  desc:'Planned sectors along NH-48 with wide roads, established schools and the most family-oriented demand in the city.',
  hist:[6200,6600,7300,8400,9900,10800],sup:[[2200,1800],[2500,1900],[2000,1850],[2700,2000],[2300,2050],[2600,2100]],
  infra:[[2024,'Sector road upgrades','done'],[2026,'Water and sewage network expansion','ongoing'],[2029,'Proposed metro extension','planned']],
  pos:['Highest share of end-user buyers','Best rental yield among tracked corridors'],neg:['Distance from main office hubs','Mixed quality among smaller developers']},
 {slug:'sohna-road',name:'Sohna Road',sectors:'Sectors 33, 47–49, 67–69',type:'Mid-market corridor',x:640,y:440,price:11500,c1:7.8,c3:8.2,yld:3.3,inv:16,launch:9,abs:66,list:0,
  desc:'A mature mid-market corridor with offices, retail and an elevated road linking south towards Sohna.',
  hist:[7100,7500,8100,9100,10500,11500],sup:[[900,780],[1100,820],[800,790],[1200,880],[950,900],[1050,920]],
  infra:[[2022,'Elevated road opened','done'],[2026,'Junction decongestion works','ongoing'],[2028,'Bus rapid transit study','planned']],
  pos:['Established retail and offices','Steady, less volatile price growth'],neg:['Traffic at peak hours','Slower growth than newer corridors']},
 {slug:'sohna',name:'Sohna',sectors:'Sohna sectors 2–36',type:'Emerging frontier',x:722,y:478,price:7400,c1:6.6,c3:7.1,yld:3.6,inv:28,launch:15,abs:52,list:0,
  desc:'The southern frontier, connected by expressway and elevated road, with lower entry prices and a longer horizon.',
  hist:[4900,5200,5600,6200,6900,7400],sup:[[1600,900],[1900,1000],[1400,950],[2000,1050],[1700,1000],[1800,1100]],
  infra:[[2023,'Expressway access opened','done'],[2026,'Township roads and utilities','ongoing'],[2030,'Proposed industrial corridor','planned']],
  pos:['Lowest entry price among tracked corridors','Expressway connectivity'],neg:['Highest unsold inventory','Long wait for social infrastructure']},
 {slug:'old-gurgaon',name:'Old Gurgaon',sectors:'Sectors 4–23',type:'Redevelopment belt',x:390,y:210,price:9800,c1:5.2,c3:5.6,yld:3.8,inv:12,launch:4,abs:77,list:0,
  desc:'The original city, where most activity is builder floors, resale and redevelopment of older plots.',
  hist:[7700,7900,8200,8800,9300,9800],sup:[[300,260],[260,250],[350,300],[200,230],[280,270],[320,290]],
  infra:[[2024,'Road widening on main arterials','done'],[2026,'Metro link to Cyber City','ongoing'],[2028,'Old city redevelopment norms','planned']],
  pos:['Highest rental yield','Very low unsold inventory'],neg:['Little new project supply','Congestion and older civic infrastructure']}
];


