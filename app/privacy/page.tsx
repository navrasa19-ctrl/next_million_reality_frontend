import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="hover:text-[var(--bright)] flex items-center gap-1.5 text-xs text-[var(--muted)]">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
          Legal & Compliance
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[var(--muted)]">
          Last revised: 27 October 2026 · Aligned with Indian Digital Personal Data Protection (DPDP) principles
        </p>
      </div>

      <div className="card-panel p-8 sm:p-10 rounded-lg space-y-6 text-xs sm:text-sm text-[var(--muted)] leading-relaxed border border-[var(--line)]">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">1. Information We Collect</h2>
          <p>
            When you request a Builder Report Card or use our intelligence tools, NextMillion Realty collects only the minimal personal data necessary to authenticate your request and deliver the report. This includes your name, verified WhatsApp phone number, and optional email address. We do NOT collect or store sensitive financial card credentials; all payments are processed through Razorpay using tokenized server-side verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">2. Purpose of Processing</h2>
          <p>
            Your mobile number is utilized strictly for one-time verification (to enforce the one-free-report anti-abuse policy) and for sending you your encrypted, expiring PDF download links. We do NOT sell, rent, or trade your phone number or search queries to real estate brokers, developers, or marketing call centers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">3. Data Retention & Right to Erasure</h2>
          <p>
            You have the right to request full erasure of your profile and historical report requests at any time via your Client Dashboard or by emailing <code>privacy@nextmillionrealty.in</code>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">4. Grievance Officer</h2>
          <p>
            For privacy inquiries or compliance matters: <br />
            Data Protection Officer, NextMillion Realty, Cyber City Node, DLF Phase 2, Gurgaon, Haryana 122002. Email: <code>compliance@nextmillionrealty.in</code>
          </p>
        </section>
      </div>
    </div>
  );
}
