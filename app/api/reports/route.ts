import { NextResponse } from 'next/server';
import { submitReportRequest } from '@/lib/api/services';

export async function POST(request: Request) {
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
  if (!body || typeof body.projectName !== 'string' || typeof body.fullName !== 'string' ||
      typeof body.phone !== 'string' || body.consent !== true ||
      !['Home buyer', 'Investor', 'NRI', 'Developer'].includes(body.userType)) {
    return NextResponse.json({ error: 'Project, name, phone, user type and consent are required' }, { status: 400 });
  }
  const result = await submitReportRequest({
    projectName: body.projectName, name: body.fullName, phone: body.phone,
    userType: body.userType, consent: true,
    email: typeof body.email === 'string' ? body.email : undefined,
    captchaToken: typeof body.captchaToken === 'string' ? body.captchaToken : undefined,
  });
  return NextResponse.json(result.data || { error: result.error }, { status: result.status });
}
