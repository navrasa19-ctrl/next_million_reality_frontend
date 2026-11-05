import { NextResponse } from 'next/server';
import { PROJECTS } from '@/lib/data/projects';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectName, userType, fullName, phone, email } = body;

    if (!projectName || !fullName || !phone) {
      return NextResponse.json(
        { error: 'Missing required fields (projectName, fullName, phone)' },
        { status: 400 }
      );
    }

    const refNumber = `NMR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const matchedProject = PROJECTS.find((p) => p.name.toLowerCase() === projectName.toLowerCase());

    return NextResponse.json({
      success: true,
      referenceNumber: refNumber,
      projectName,
      matchedProjectId: matchedProject?.id || null,
      userType: userType || 'Home buyer',
      fullName,
      phone,
      email: email || null,
      status: 'Requested',
      turnaroundHours: '24 hours',
      createdAt: new Date().toISOString()
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

