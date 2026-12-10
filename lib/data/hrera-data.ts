export type HreraListing = {
  id: string;
  name: string;
  developer: string;
  promoter: string;
  market: string;
  marketName: string;
  sector: string;
  town: string;
  address: string;
  type: "Residential" | "Plotted / floors" | "Commercial" | string;
  typeFrom: string;
  rera: {
    projectId: string;
    certificate: string;
    validUntil: string;
    detailUrl: string;
    source: string;
    asOf: string;
  };
  research: {
    status: string;
    score: number | null;
    grade: string | null;
    pricePerSqft: number | null;
    configurations: string;
    appreciation: number | null;
    verification: string | null;
  };
  show: boolean;
  needsCheck: string[];
  developerId: string;
  flags: {
    defaulter: boolean;
    developerLapsed: number;
    developerDefaulter: number;
  };
};

export type HreraMarket = {
  slug: string;
  name: string;
  tag: string;
  sectors: string;
  summary: string;
  whatToCheck: string[];
  activeProjects: number;
  byType: Record<string, number>;
  topDevelopers: { name: string; count: number }[];
  stats: {
    avgPricePerSqft: number | null;
    cagr3y: number | null;
    rentalYield: number | null;
    unsoldMonths: number | null;
    priceHistory: unknown[];
    status: string;
    asOf: string | null;
  };
  source: {
    activeProjects: string;
  };
  show?: boolean;
};

export const HRERA_MARKETS: HreraMarket[] = [
  {
    slug: "dwarka-expressway",
    name: "Dwarka Expressway",
    tag: "High-growth corridor",
    sectors: "Sectors 36A, 37C, 37D and 99–115",
    summary:
      "The expressway linking Gurugram to Dwarka and the airport side of Delhi. Most of the corridor's supply is recent, so many projects are still under construction.",
    whatToCheck: [
      "How far the tower is from the expressway service road and the nearest finished access road",
      "Delivery record of the builder on earlier Dwarka Expressway projects",
      "Whether water, sewer and power connections for the sector are in place",
    ],
    activeProjects: 111,
    byType: { Residential: 99, Commercial: 8, "Plotted / floors": 4 },
    topDevelopers: [
      { name: "Signature Global", count: 8 },
      { name: "Krisumi", count: 6 },
      { name: "Hero", count: 5 },
      { name: "M3M", count: 5 },
      { name: "Whiteland", count: 5 },
      { name: "Emaar", count: 4 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "golf-course-extension",
    name: "Golf Course Extension Road",
    tag: "Ultra-luxury corridor",
    sectors: "Sectors 57–66",
    summary:
      "The southern continuation of Golf Course Road, home to many of Gurugram's large premium launches. Social infrastructure is more established than in newer corridors.",
    whatToCheck: [
      "Real carpet area behind the premium price per sq ft",
      "Traffic access at peak hours to Golf Course Road and Sohna Road",
      "Maintenance charges and how they are calculated",
    ],
    activeProjects: 61,
    byType: { Residential: 56, "Plotted / floors": 2, Commercial: 3 },
    topDevelopers: [
      { name: "Emaar", count: 10 },
      { name: "Oberoi", count: 6 },
      { name: "Anant Raj", count: 4 },
      { name: "Birla", count: 3 },
      { name: "M3M", count: 3 },
      { name: "Samsara", count: 3 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "golf-course-road",
    name: "Golf Course Road",
    tag: "Established prime corridor",
    sectors: "Sectors 27, 28, 42, 43 and 53–56",
    summary:
      "Gurugram's most established premium address, with metro access and mature retail and offices. New supply is limited and mostly redevelopment or small parcels.",
    whatToCheck: [
      "Whether the price is justified against resale deals in neighbouring towers",
      "Parking and visitor access in a dense, built-up area",
      "Construction disruption from nearby redevelopment",
    ],
    activeProjects: 15,
    byType: { Residential: 14, Commercial: 1 },
    topDevelopers: [
      { name: "Godrej", count: 4 },
      { name: "Ananta", count: 1 },
      { name: "Silverglades", count: 1 },
      { name: "Lodha", count: 1 },
      { name: "Experion", count: 1 },
      { name: "DLF", count: 1 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "spr",
    name: "Southern Peripheral Road (SPR)",
    tag: "Inflection corridor",
    sectors: "Sectors 69–76",
    summary:
      "The road linking Golf Course Extension Road to NH-48, with commercial projects and new residential towers. Several flyovers and underpasses have changed access in recent years.",
    whatToCheck: [
      "Which side of SPR the project sits on and how it is reached",
      "Mix of commercial and residential supply in the sector",
      "Status of the sector roads around the site",
    ],
    activeProjects: 39,
    byType: { Residential: 33, Commercial: 4, "Plotted / floors": 2 },
    topDevelopers: [
      { name: "DLF", count: 6 },
      { name: "Whiteland", count: 6 },
      { name: "Tulip", count: 4 },
      { name: "Pyramid", count: 3 },
      { name: "Signature Global", count: 3 },
      { name: "BPTP", count: 2 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "sohna-road",
    name: "Sohna Road",
    tag: "Established mid-premium corridor",
    sectors: "Sectors 33, 46–51, 67 and 68",
    summary:
      "A long-established residential and commercial stretch running south from central Gurugram, with schools, hospitals and retail already in place.",
    whatToCheck: [
      "Age and condition of nearby buildings for resale comparison",
      "Access to the elevated road versus the service lanes",
      'Extra charges on projects marketed as "ready"',
    ],
    activeProjects: 20,
    byType: { Residential: 18, Commercial: 2 },
    topDevelopers: [
      { name: "DLF", count: 2 },
      { name: "Elan", count: 2 },
      { name: "Antriksh", count: 1 },
      { name: "GLS", count: 1 },
      { name: "Godrej", count: 1 },
      { name: "Pareena", count: 1 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "new-gurgaon",
    name: "New Gurgaon",
    tag: "End-user community",
    sectors: "Sectors 77–95",
    summary:
      "A large belt along NH-48 towards Manesar, with wide sector roads and many completed communities alongside new launches. Popular with end users looking for more space per rupee.",
    whatToCheck: [
      "Distance to NH-48 and the nearest finished sector road",
      "Occupancy in completed projects nearby",
      "Whether affordable-housing rules apply to the project",
    ],
    activeProjects: 142,
    byType: { Residential: 118, "Plotted / floors": 14, Commercial: 10 },
    topDevelopers: [
      { name: "Signature Global", count: 14 },
      { name: "Ashiana", count: 9 },
      { name: "JMS", count: 9 },
      { name: "M3M", count: 8 },
      { name: "Godrej", count: 8 },
      { name: "Ganga", count: 5 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "central-gurugram",
    name: "Central and Old Gurugram",
    tag: "Redevelopment pocket",
    sectors: "Sectors 1–45 within Gurugram city",
    summary:
      "The older, built-up heart of the city. New projects here are usually redevelopments or small sites, close to existing markets, the metro and NH-48.",
    whatToCheck: [
      "Title and approval history for redevelopment sites",
      "Parking and road width around the plot",
      "How the price compares with resale in the same sector",
    ],
    activeProjects: 18,
    byType: { Residential: 17, "Plotted / floors": 1 },
    topDevelopers: [
      { name: "Alpha Corp", count: 2 },
      { name: "Birla", count: 2 },
      { name: "Godrej", count: 2 },
      { name: "Ashiana", count: 1 },
      { name: "Divine", count: 1 },
      { name: "M3M", count: 1 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "sohna",
    name: "Sohna",
    tag: "Emerging affordable belt",
    sectors: "Sohna town sectors 1–36",
    summary:
      "A fast-growing belt south of Gurugram with many affordable and plotted projects. Prices are lower, and so is the level of existing infrastructure.",
    whatToCheck: [
      "Whether the project falls under affordable or DDJAY rules, and what that allows",
      "Water supply and road access to the specific sector",
      "The builder's record on delivering affordable projects on time",
    ],
    activeProjects: 62,
    byType: { Residential: 53, Commercial: 5, "Plotted / floors": 4 },
    topDevelopers: [
      { name: "Signature Global", count: 5 },
      { name: "Central Park", count: 4 },
      { name: "ROF", count: 3 },
      { name: "Bonheur", count: 3 },
      { name: "Ashiana", count: 2 },
      { name: "Aster", count: 2 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "manesar",
    name: "Manesar and NH-48 belt",
    tag: "Industrial-led market",
    sectors: "Manesar sectors M1–M14 and the NH-48 belt beyond",
    summary:
      "Residential projects close to the IMT Manesar industrial area and the NH-48 corridor towards Jaipur. Demand is driven largely by people working in the industrial belt.",
    whatToCheck: [
      "Distance to IMT Manesar and NH-48 interchanges",
      "Rental demand from the industrial workforce",
      "Sector infrastructure, which varies widely between sectors",
    ],
    activeProjects: 33,
    byType: { Residential: 28, "Plotted / floors": 3, Commercial: 2 },
    topDevelopers: [
      { name: "M3M", count: 6 },
      { name: "JMS", count: 4 },
      { name: "Signature Global", count: 3 },
      { name: "Ashiana", count: 2 },
      { name: "Eldeco", count: 2 },
      { name: "Smartworld", count: 1 },
    ],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "pataudi-farrukhnagar",
    name: "Pataudi and Farrukhnagar",
    tag: "Peripheral plotted market",
    sectors: "Pataudi and Farrukhnagar town sectors",
    summary:
      "Smaller towns on the western edge of Gurugram district, mostly plotted colonies and low-rise floors at entry-level prices.",
    whatToCheck: [
      "Licence and approval status of plotted colonies",
      "Road connectivity to Gurugram city and the KMP Expressway",
      "Resale liquidity, which is usually lower than in city sectors",
    ],
    activeProjects: 17,
    byType: { Residential: 15, "Plotted / floors": 2 },
    topDevelopers: [],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
  {
    slug: "gurugram-faridabad-road",
    name: "Gurugram–Faridabad Road",
    tag: "Aravalli-side luxury",
    sectors: "Gwal Pahari and nearby",
    summary:
      "A small, green stretch along the Aravallis between Gurugram and Faridabad, with a handful of low-density luxury projects.",
    whatToCheck: [
      "Environmental and forest-land clearances for the site",
      "Distance to Golf Course Road and MG Road",
      "Water and sewer arrangements",
    ],
    activeProjects: 4,
    byType: { Residential: 4 },
    topDevelopers: [{ name: "Adani", count: 2 }],
    stats: {
      avgPricePerSqft: null,
      cagr3y: null,
      rentalYield: null,
      unsoldMonths: null,
      priceHistory: [],
      status: "pending_research",
      asOf: null,
    },
    source: { activeProjects: "HRERA Gurugram register, 2026-12-09" },
  },
];
