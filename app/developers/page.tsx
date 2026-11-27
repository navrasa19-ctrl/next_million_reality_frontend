'use client';

import React, { useState } from 'react';
import { apiFetch } from '@/lib/api/client';
import { Captcha } from '@/components/common/Captcha';
import { 
  Building2, 
  CheckCircle2, 
  Send, 
  AlertOctagon
} from 'lucide-react';

export default function DevelopersPage() {

  const [company, setCompany] = useState('');
  const [projectName, setProjectName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goals, setGoals] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaVersion, setCaptchaVersion] = useState(0);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError('');
    const result = await apiFetch<{ submitted: boolean }>('/developers/audit-enquiries', {
      method: 'POST', body: JSON.stringify({ company, project: projectName, contact_name: contactName, email, phone: phone || undefined, goals, captcha_token: captcha || undefined }),
    });
    setBusy(false); setCaptcha(''); setCaptchaVersion(v => v + 1);
    if (result.data?.submitted && !result.error) setSubmitted(true);
    else setError(result.error?.message || 'Unable to submit enquiry. Please try again.');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <Building2 className="w-4 h-4" />
          <span>Institutional Developer Services</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Marketing Efforts Audit
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Independent diagnostic auditing of real estate marketing efficiency, channel partner commission leakages, and digital conversion funnels for Gurgaon promoters.
        </p>
      </div>

      {/* Strict Independence Wall Notice */}
      <div className="card-panel p-6 sm:p-8 rounded-lg border-2 border-[#d9a94f]/50 bg-gradient-to-r from-[#1d1609] via-[#0c0a06] to-[#1a1308] text-[#f6e7bf] shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-[#f0cf7a]">
          <AlertOctagon className="w-5 h-5 text-amber-400" />
          <h2 className="font-serif text-xl font-bold text-white">
            Mandatory Firewall & Independence Guarantee
          </h2>
        </div>
        <p className="text-xs text-[#b8a882] leading-relaxed">
          <strong>Audits Never Influence Ratings:</strong> The Marketing Efforts Audit is conducted by our commercial diagnostics team and operates behind an immutable ethical and operational wall. Commissioning an audit does NOT grant access to the NextMillion Score engine, does NOT alter project risk flags, and does NOT permit sponsored ranking on our public leaderboard.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: What the Audit Delivers */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <h3 className="font-serif text-3xl font-bold text-[var(--ink)]">
              What We Audit
            </h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Most developers spend 4% to 8% of project gross revenue on brokers, channel partners, and digital lead generators with near-zero attribution accountability. We audit your capital efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card-panel p-5 rounded-lg space-y-2 border border-[var(--line)]">
              <div className="w-8 h-8 rounded bg-[var(--bright)]/10 text-[var(--bright)] flex items-center justify-center font-bold text-xs">
                01
              </div>
              <h4 className="font-serif font-bold text-base text-[var(--ink)]">Channel Partner Audit</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Diagnose duplicate broker claims, unverified kicker payouts, and unauthorized price discounting that damages brand prestige.
              </p>
            </div>

            <div className="card-panel p-5 rounded-lg space-y-2 border border-[var(--line)]">
              <div className="w-8 h-8 rounded bg-[var(--bright)]/10 text-[var(--bright)] flex items-center justify-center font-bold text-xs">
                02
              </div>
              <h4 className="font-serif font-bold text-base text-[var(--ink)]">Lead Quality Diagnostics</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Analyze digital agency media spend across Google, Meta, and portals to identify bot traffic and low-intent click farms.
              </p>
            </div>

            <div className="card-panel p-5 rounded-lg space-y-2 border border-[var(--line)]">
              <div className="w-8 h-8 rounded bg-[var(--bright)]/10 text-[var(--bright)] flex items-center justify-center font-bold text-xs">
                03
              </div>
              <h4 className="font-serif font-bold text-base text-[var(--ink)]">Sales Gallery Funnel</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Measure walk-in conversion drop-offs, follow-up latency, and customer friction during loan pre-qualification.
              </p>
            </div>

            <div className="card-panel p-5 rounded-lg space-y-2 border border-[var(--line)]">
              <div className="w-8 h-8 rounded bg-[var(--bright)]/10 text-[var(--bright)] flex items-center justify-center font-bold text-xs">
                04
              </div>
              <h4 className="font-serif font-bold text-base text-[var(--ink)]">Competitor Price Discovery</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Empirical ground checks against competing launches in the same sector to calibrate net realization per square foot.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Confidential Enquiry Form */}
        <div className="lg:col-span-5 card-panel p-6 sm:p-8 rounded-lg border border-[var(--line)] shadow-xl space-y-5">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
              Confidential Intake Queue
            </span>
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)] mt-1">
              Enquire About an Audit
            </h3>
            <p className="text-xs text-[var(--muted)] mt-1">
              Submissions go to our dedicated institutional advisory queue, segregated from the ratings desk.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Developer / Company Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Realty Infrastructure"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Project Name & Micro-Market
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Grandeur, Dwarka Expressway"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[var(--ink)] mb-1">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--ink)] mb-1">
                    Direct Phone
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Official Corporate Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="person@developerdomain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Audit Scope & Primary Objectives
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Detail your sales target, channel partner leakages, or launch timeline..."
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <Captcha key={captchaVersion} onToken={setCaptcha} />
                {error && <p role="alert" className="text-rose-400">{error}</p>}
                <button
                type="submit"
                  disabled={busy || (!!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !captcha)}
                className="gold-btn w-full py-3 rounded text-xs font-semibold flex items-center justify-center gap-2 mt-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Confidential Audit Request</span>
              </button>
            </form>
          ) : (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <strong className="font-serif text-lg text-[var(--ink)] block">
                Audit Intake Received
              </strong>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Thank you, <strong>{contactName}</strong>. Your audit inquiry for <strong>{projectName}</strong> has been assigned to our Institutional Advisory partner. We will contact you at <strong>{email}</strong> within 1 business day.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-[var(--bright)] underline pt-2 block mx-auto"
              >
                Submit another inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
