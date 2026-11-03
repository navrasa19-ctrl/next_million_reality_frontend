import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="hover:text-[var(--bright)] flex items-center gap-1.5 text-xs text-[var(--muted)]">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
          Legal Agreement
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Terms of Service
        </h1>
        <p className="text-xs text-[var(--muted)]">
          Last updated: 27 October 2026 · Governing usage of NextMillion Realty
        </p>
      </div>

      <div className="card-panel p-8 sm:p-10 rounded-lg space-y-6 text-xs sm:text-sm text-[var(--muted)] leading-relaxed border border-[var(--line)]">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">1. Nature of the Service</h2>
          <p>
            NextMillion Realty publishes independent empirical research, scoring indices, and mathematical scenarios for real estate properties in the Gurgaon market. NextMillion Realty is NOT a real estate broker, underwriter, or registered investment advisor. The information provided is for educational and research screening purposes only.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">2. User Eligibility & Free Report Policy</h2>
          <p>
            Each verified mobile telephone number or user account is eligible for exactly one free &ldquo;Report Lite&rdquo;. NextMillion Realty reserves the right to reject duplicate, fraudulent, or automated bot requests. Additional or institutional dossiers require payment through authorized gateways.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">3. Intellectual Property</h2>
          <p>
            All NextMillion Score formulations, Six-Layer Due Diligence frameworks, website design, and published magazine editions are proprietary intellectual property. Automated scraping or redistribution without written consent is strictly prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">4. Governing Law & Jurisdiction</h2>
          <p>
            These terms are governed by the laws of India. Any legal dispute arising out of or related to these services shall be subject to the exclusive jurisdiction of the competent courts in Gurgaon, Haryana.
          </p>
        </section>
      </div>
    </div>
  );
}

