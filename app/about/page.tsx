import React from 'react';
import Link from 'next/link';
import { ShieldCheck, MapPin, Target, Sparkles, Building2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          <span>Independent Property Intelligence · Gurgaon</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          About NextMillion Realty
        </h1>
        <p className="font-serif italic text-lg text-[var(--bright)]">
          “We look beyond the sales pitch.”
        </p>
      </div>

      {/* Founder Letter */}
      <div className="card-panel p-8 sm:p-10 rounded-lg space-y-6 shadow-xl leading-relaxed text-xs sm:text-sm text-[var(--ink)]">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)] border-b border-[var(--line)] pb-3">
          A Note from the Founder
        </h2>

        <p className="text-[var(--muted)] leading-relaxed">
          The property market in Gurgaon has experienced extraordinary growth over the past decade. Yet, the way real estate decisions are made remains surprisingly opaque. Buyers committing their life savings—their &ldquo;next million&rdquo;—are typically guided by glossy brochures, developer-sponsored advertisements, and brokers incentivized solely by sales commission.
        </p>

        <p className="text-[var(--muted)] leading-relaxed">
          We founded NextMillion Realty on a simple, uncompromising conviction: <strong>Property research must be forensic, evidence-backed, and completely independent of seller commissions.</strong>
        </p>

        <p className="text-[var(--muted)] leading-relaxed">
          When you request a Builder Report Card from us, we do not send you sales fluff. We scrutinize the designated RERA escrow bank accounts to verify if 70% of buyer funds are actually retained for construction. We cross-reference advertised rates with registered conveyance deeds at the sub-registrar office to expose artificial price loading. And we present projected appreciation as ranges with transparent assumptions, rather than false promises.
        </p>

        <div className="pt-4 border-t border-[var(--line)] flex justify-between items-center text-xs">
          <div>
            <strong className="text-[var(--ink)] block font-serif text-base">The Founder & Research Desk</strong>
            <span className="text-[var(--muted)]">NextMillion Realty · Gurgaon, Haryana</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-mono">
            Est. 2026 · Gurgaon Focused
          </span>
        </div>
      </div>

      {/* Three Institutional Commitments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-panel p-6 rounded-lg space-y-2 border border-[var(--line)]">
          <Target className="w-6 h-6 text-[var(--bright)] mb-2" />
          <h3 className="font-serif text-lg font-bold text-[var(--ink)]">Evidence Over Opinion</h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Every score, risk flag, and benchmark is grounded in verifiable public filings and registered deeds.
          </p>
        </div>

        <div className="card-panel p-6 rounded-lg space-y-2 border border-[var(--line)]">
          <ShieldCheck className="w-6 h-6 text-emerald-400 mb-2" />
          <h3 className="font-serif text-lg font-bold text-[var(--ink)]">Zero Commissions</h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            We never accept broker fees or kickbacks from builders. Our loyalty remains strictly with the buyer.
          </p>
        </div>

        <div className="card-panel p-6 rounded-lg space-y-2 border border-[var(--line)]">
          <Building2 className="w-6 h-6 text-[var(--bright)] mb-2" />
          <h3 className="font-serif text-lg font-bold text-[var(--ink)]">Gurgaon Specialists</h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            From Dwarka Expressway to Golf Course Extension, we conduct daily on-ground engineering audits.
          </p>
        </div>
      </div>

      {/* Contact & Location Footer Box */}
      <div className="card-panel p-6 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--muted)] bg-[var(--soft)]/50">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[var(--bright)] flex-none" />
          <span>Headquartered in Gurgaon, Haryana, India · intelligence@nextmillionrealty.in</span>
        </div>
        <Link href="/request-report" className="gold-btn px-4 py-2 rounded text-xs font-semibold flex-none">
          Request a Report ↗
        </Link>
      </div>
    </div>
  );
}
