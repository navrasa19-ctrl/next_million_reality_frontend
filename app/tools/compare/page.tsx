'use client';

import React from 'react';
import { ProjectComparator } from '@/components/tools/ProjectComparator';
import Link from 'next/link';

export default function CompareProjectsPage() {
  return (
    <div className="section">
      <div className="wrap">
        {/* Navigation */}
        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/#tools" className="textlink">
            ← Back to Home Tools Section
          </Link>
          <Link href="/tools" className="textlink">
            Tools Hub →
          </Link>
        </div>

        <div className="sectionhead">
          <div>
            <div className="eyebrow">Side-by-Side Due Diligence Matrix</div>
            <h1>Compare Gurgaon Developments</h1>
          </div>
          <span className="tagline">Compare Matrix Engine v1.0</span>
        </div>

        <ProjectComparator />
      </div>
    </div>
  );
}
