'use client';

import React from 'react';
import { AppreciationCalculator } from '@/components/tools/AppreciationCalculator';
import Link from 'next/link';

export default function AppreciationCalculatorPage() {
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
            <div className="eyebrow">Mathematical Capital Projection</div>
            <h1>Appreciation Scenario Calculator</h1>
          </div>
          <span className="tagline">Scenario Engine v1.0</span>
        </div>

        <AppreciationCalculator />
      </div>
    </div>
  );
}
