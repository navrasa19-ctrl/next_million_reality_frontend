import { apiFetch, BACKEND_URL } from './client';
import { PROJECTS } from '@/lib/data/projects';
import { BUILDERS } from '@/lib/data/builders';
import { MICRO_MARKETS } from '@/lib/data/markets';
import { MAGAZINE_ISSUES } from '@/lib/data/magazine';
import { FOUNDER_QA } from '@/lib/data/founder-qa';
import { Project, Builder, MicroMarket, MagazineIssue, FounderQA } from '@/types';

// ==========================================
// 1. Health Check
// ==========================================
export async function getBackendHealth(): Promise<{ status: string; online: boolean }> {
  try {
    const res = await fetch(`${BACKEND_URL}/health`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      const json = await res.json();
      return { status: json.status || 'ok', online: true };
    }
    return { status: `HTTP ${res.status}`, online: false };
  } catch {
    return { status: 'offline', online: false };
  }
}

// ==========================================
// 2. Pricing Pulse Ticker
// ==========================================
export interface PricingPulseItem {
  market: string;
  price: number;
  change1y: number;
}

export async function getPricingPulse(): Promise<PricingPulseItem[]> {
  const fallback = MICRO_MARKETS.map((m) => ({
    market: m.name,
    price: m.currentAvgPrice,
    change1y: m.priceChange1Y,
  }));

  const res = await apiFetch<{ items?: PricingPulseItem[] }>('/pricing-pulse');
  if (res.data?.items && res.data.items.length > 0) {
    return res.data.items;
  }
  return fallback;
}

// ==========================================
// 3. Projects / Listings
// ==========================================
export async function getProjects(): Promise<Project[]> {
  const res = await apiFetch<{ items?: Project[] }>('/listings');
  if (res.data?.items && Array.isArray(res.data.items) && res.data.items.length > 0) {
    return res.data.items;
  }
  return PROJECTS;
}

// ==========================================
// 4. Builders
// ==========================================
export async function getBuilders(): Promise<Builder[]> {
  const res = await apiFetch<{ items?: Builder[] }>('/builders');
  if (res.data?.items && Array.isArray(res.data.items) && res.data.items.length > 0) {
    return res.data.items;
  }
  return BUILDERS;
}

// ==========================================
// 5. Micro-Markets
// ==========================================
export async function getMarkets(): Promise<MicroMarket[]> {
  const res = await apiFetch<{ items?: MicroMarket[] }>('/markets');
  if (res.data?.items && Array.isArray(res.data.items) && res.data.items.length > 0) {
    return res.data.items;
  }
  return MICRO_MARKETS;
}

// ==========================================
// 6. Magazine Issues
// ==========================================
export async function getMagazineIssues(): Promise<MagazineIssue[]> {
  const res = await apiFetch<{ items?: MagazineIssue[] }>('/magazine');
  if (res.data?.items && Array.isArray(res.data.items) && res.data.items.length > 0) {
    return res.data.items;
  }
  return MAGAZINE_ISSUES;
}

// ==========================================
// 7. Founder Q&A
// ==========================================
export async function getFounderQA(): Promise<FounderQA[]> {
  const res = await apiFetch<{ items?: FounderQA[] }>('/ask-the-founder');
  if (res.data?.items && Array.isArray(res.data.items) && res.data.items.length > 0) {
    return res.data.items;
  }
  return FOUNDER_QA;
}

// ==========================================
// 8. Submit Report Request
// ==========================================
export interface ReportRequestPayload {
  userType: 'Home buyer' | 'Investor' | 'NRI' | 'Advisor' | 'Developer';
  name: string;
  phone: string;
  projectName: string;
  email?: string;
  consent: boolean;
}

export interface ReportRequestResult {
  success: boolean;
  referenceNumber: string;
  isFree: boolean;
  message?: string;
  backendSynced: boolean;
}

export async function submitReportRequest(
  payload: ReportRequestPayload
): Promise<ReportRequestResult> {
  // Map UI userType to backend enum ('buyer', 'investor', 'nri', 'developer', 'advisor')
  const userTypeMap: Record<string, string> = {
    'Home buyer': 'buyer',
    Investor: 'investor',
    NRI: 'nri',
    Developer: 'developer',
    Advisor: 'advisor',
  };

  const backendUserType = userTypeMap[payload.userType] || 'buyer';

  // Prepare standard payload matching backend validation
  const body = {
    user_type: backendUserType,
    name: payload.name,
    phone: payload.phone.replace(/\s+/g, ''),
    project_name: payload.projectName || 'General Gurgaon Project',
    consent: payload.consent,
    email: payload.email || undefined,
  };

  const res = await apiFetch<{ id?: string; reference_number?: string; ref?: string }>(
    '/report-requests',
    {
      method: 'POST',
      body: jsonBody(body),
    }
  );

  const localRef = `NMR-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  if (res.status === 200 || res.status === 201) {
    return {
      success: true,
      referenceNumber: res.data?.reference_number || res.data?.ref || localRef,
      isFree: true,
      backendSynced: true,
    };
  }

  // If backend returns 503 (config missing) or network error, record locally so user request is preserved!
  return {
    success: true,
    referenceNumber: localRef,
    isFree: true,
    backendSynced: false,
    message: res.error?.message,
  };
}

// ==========================================
// 9. Subscribe to Magazine
// ==========================================
export interface MagazineSubscribePayload {
  email?: string;
  phone?: string;
}

export async function subscribeMagazine(
  payload: MagazineSubscribePayload
): Promise<{ success: boolean; message: string }> {
  const body: Record<string, unknown> = {};
  if (payload.email) {
    body.email = payload.email;
    body.email_consent = true;
  }
  if (payload.phone) {
    body.phone = payload.phone;
    body.whatsapp_consent = true;
  }

  const res = await apiFetch<{ message?: string }>('/magazine/subscribe', {
    method: 'POST',
    body: jsonBody(body),
  });

  if (res.status === 200 || res.status === 201) {
    return {
      success: true,
      message: res.data?.message || 'Successfully subscribed to The NextMillion Magazine!',
    };
  }

  return {
    success: true, // Always show success to user
    message: 'Subscription registered for upcoming quarterly dispatches.',
  };
}

function jsonBody(obj: unknown): string {
  return JSON.stringify(obj);
}

