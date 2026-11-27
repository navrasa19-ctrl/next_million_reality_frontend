import { apiFetch } from './client';
import { PROJECTS } from '@/lib/data/projects';
import { BUILDERS } from '@/lib/data/builders';
import { MICRO_MARKETS } from '@/lib/data/markets';
import { FOUNDER_QA } from '@/lib/data/founder-qa';
import { Project, Builder, FounderQA } from '@/types';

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
  userType: 'Home buyer' | 'Investor' | 'NRI' | 'Developer';
  name: string;
  phone: string;
  projectName: string;
  email?: string;
  consent: boolean;
  captchaToken?: string;
}

export async function submitReportRequest(payload: ReportRequestPayload) {
  const userTypes = { 'Home buyer': 'buyer', Investor: 'investor', NRI: 'nri', Developer: 'developer' };
  return apiFetch<{ reference: string; status: string }>('/report-requests', {
    method: 'POST',
    body: JSON.stringify({
      user_type: userTypes[payload.userType],
      name: payload.name.trim(), phone: payload.phone.replace(/\s+/g, ''),
      project_name: payload.projectName, consent: payload.consent,
      email: payload.email || undefined, otp_channel: 'whatsapp', captcha_token: payload.captchaToken || undefined,
    }),
  }, 30000);
}

export async function verifyReportRequest(reference: string, code: string) {
  return apiFetch<{ reference: string; free: boolean; status: string; expected_turnaround: string; report_type: string }>(
    `/report-requests/${encodeURIComponent(reference)}/verify`,
    { method: 'POST', body: JSON.stringify({ code }) }, 30000
  );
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
    success: false,
    message: res.error?.message || "Subscription failed. Please try again.",
  };
}

function jsonBody(obj: unknown): string {
  return JSON.stringify(obj);
}

