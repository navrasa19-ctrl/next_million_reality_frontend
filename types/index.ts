export interface MicroMarket {
  id: string;
  name: string;
  slug: string;
  currentAvgPrice: number;
  priceChange1Y: number;
  status: 'Verified' | 'Data pending verification' | 'Stale';
  asOfDate: string;
  sourceName: string;
  sourceUrl: string;
  summary: string;
  infrastructureHighlights: string[];
  supplyStatus: string;
  topProjects: string[];
}

export interface LayerScores {
  builder: number;
  price: number;
  rera: number;
  market: number;
  investment: number;
  digital: number;
}

export interface Builder {
  id: string;
  name: string;
  slug: string;
  headquarters: string;
  established: number;
  reraRegistration: string;
  status: 'Active' | 'Under Review';
  score: number;
  grade: 'A' | 'B' | 'C' | 'D';
  trend: string;
  lastUpdated: string;
  deliveryRecord: {
    delivered: number;
    delayed: number;
    ongoing: number;
    totalSqFt: string;
  };
  layerScores: LayerScores;
  description: string;
  correctionNotes?: string;
  activeProjectsCount: number;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  developer?: string;
  builderId: string;
  builderName: string;
  marketSlug: string;
  marketName: string;
  market?: string;
  sector?: string;
  status: 'Under construction' | 'Ready' | 'uc' | 'ready';
  pricePerSqFt: number;
  pricePerSqft?: number;
  minCr?: number;
  maxCr?: number;
  bhk?: number[];
  score: number;
  grade: 'A' | 'B' | 'C' | 'D';
  budgetBand: string;
  unitTypes: string;
  reraNumber: string;
  possession: string;
  launchDate: string;
  lo?: number;
  base?: number;
  hi?: number;
  scenarios: {
    conservative: number;
    base: number;
    optimistic: number;
  };
  assumptions: string;
  summary: string;
  risk?: string;
  layerScores: LayerScores;
  layers?: Record<string, number>;
  verification?: 'verified' | 'pending' | 'stale';
  asOf?: string;
  commercial?: boolean;
  riskFlags: string[];
  evidenceChecklist: string[];
  dataSources: Array<{
    name: string;
    asOf: string;
    url: string;
  }>;
}

export interface ReportRequest {
  id: string;
  referenceNumber: string;
  projectName: string;
  userType: 'Home buyer' | 'Investor' | 'NRI' | 'Advisor' | 'Developer';
  fullName: string;
  phone: string;
  email?: string;
  type: 'Lite' | 'Full';
  status: 'Requested' | 'Verified' | 'In research' | 'In review' | 'Ready' | 'Delivered';
  isFree: boolean;
  turnaroundHours: string;
  createdAt: string;
  assignedAnalyst?: string;
  downloadUrl?: string;
}

export interface MagazineIssue {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  coverBg: string;
  coverAccent: string;
  publishDate: string;
  status: 'Published' | 'Preview';
  summary: string;
  tableOfContents: string[];
  sampleArticle: {
    title: string;
    subtitle: string;
    readTime: string;
    author: string;
    sections: Array<{
      heading?: string;
      paragraphs: string[];
    }>;
  };
}

export interface FounderQA {
  id: string;
  question: string;
  askerName: string;
  topic: 'Due Diligence' | 'Pricing & Valuation' | 'RERA & Litigation' | 'Exit Strategies' | 'Market Trends';
  answer: string;
  answeredDate: string;
  upvotes: number;
}

export interface DeveloperAuditEnquiry {
  id: string;
  company: string;
  projectName: string;
  contactName: string;
  email: string;
  phone: string;
  goals: string;
  createdAt: string;
  status: 'Pending' | 'Contacted' | 'Closed';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
}

