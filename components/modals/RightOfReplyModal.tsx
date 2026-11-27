'use client';

import React, { useState } from 'react';
import { apiFetch } from '@/lib/api/client';
import { BUILDERS } from '@/lib/data/builders';
import { Captcha } from '@/components/common/Captcha';
import { useApp } from '@/lib/context/AppContext';
import { X, CheckCircle2, ShieldAlert, Send } from 'lucide-react';

export const RightOfReplyModal: React.FC = () => {
  const { isRightOfReplyOpen, closeRightOfReply, replyBuilderName } = useApp();

  const [builderName, setBuilderName] = useState('');
  const [repName, setRepName] = useState('');
  const [designation, setDesignation] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [claimSection, setClaimSection] = useState('Delivery Milestone');
  const [claimDetails, setClaimDetails] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaVersion, setCaptchaVersion] = useState(0);
  const [ticket, setTicket] = useState('');

  const [prevOpen, setPrevOpen] = useState(isRightOfReplyOpen);
  const [prevBuilder, setPrevBuilder] = useState(replyBuilderName);

  if (isRightOfReplyOpen !== prevOpen || replyBuilderName !== prevBuilder) {
    setPrevOpen(isRightOfReplyOpen);
    setPrevBuilder(replyBuilderName);
    if (replyBuilderName) {
      setBuilderName(replyBuilderName);
    }
    setSubmitted(false);
    setError('');
    setCaptcha('');
  }

  if (!isRightOfReplyOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const builder = BUILDERS.find(item => item.name.toLowerCase() === builderName.trim().toLowerCase());
    if (!builder) { setError('Select a builder listed on the site.'); return; }
    setBusy(true); setError('');
    const result = await apiFetch<{ id: string }>(`/builders/${encodeURIComponent(builder.slug)}/corrections`, {
      method: 'POST', body: JSON.stringify({ name: repName, role: designation, email: officialEmail, message: `${claimSection}: ${claimDetails}`, evidence_url: evidenceUrl || undefined, captcha_token: captcha || undefined }),
    });
    setBusy(false); setCaptcha(''); setCaptchaVersion(v => v + 1);
    if (result.data?.id && !result.error) { setTicket(result.data.id); setSubmitted(true); }
    else setError(result.error?.message || 'Unable to submit correction. Please try again.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="replyModalTitle"
    >
      <div className="relative w-full max-w-lg bg-[var(--card)] border border-[var(--line)] rounded-lg shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={closeRightOfReply}
          disabled={busy}
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--muted)] hover:text-[var(--bright)] bg-[var(--soft)] hover:bg-[var(--line)] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#d9a94f] flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Editorial Right of Reply & Correction</span>
              </span>
              <h2 id="replyModalTitle" className="font-serif text-2xl font-semibold text-[var(--ink)] mt-1">
                Builder Correction Review
              </h2>
              <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
                We believe in rigorous accountability. If any published metric regarding delivery dates, litigation, or escrow balances is factually inaccurate, submit verifiable proof below for an immediate editorial review.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Developer / Builder Entity
                </label>
                <input
                  type="text"
                  required
                  value={builderName}
                  onChange={(e) => setBuilderName(e.target.value)}
                  placeholder="e.g. Cedarstone Developers"
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[var(--ink)] mb-1">
                    Representative Name
                  </label>
                  <input
                    type="text"
                    required
                    value={repName}
                    onChange={(e) => setRepName(e.target.value)}
                    placeholder="Full name"
                    className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--ink)] mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Head of Compliance"
                    className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Official Corporate Email (Verified Domain)
                </label>
                <input
                  type="email"
                  required
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  placeholder="name@companydomain.com"
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Disputed Layer or Field
                </label>
                <select
                  value={claimSection}
                  onChange={(e) => setClaimSection(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                >
                  <option>Delivery Milestone & Delayed Count</option>
                  <option>RERA Escrow Account & Compliance</option>
                  <option>Sub-Registrar Benchmark & Price Discovery</option>
                  <option>Litigation or Dispute Disclosures</option>
                  <option>Sanctioned Layout / Environmental Clearance</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Description of Factual Discrepancy
                </label>
                <textarea
                  required
                  rows={3}
                  value={claimDetails}
                  onChange={(e) => setClaimDetails(e.target.value)}
                  placeholder="Detail the exact data point, the stated error, and the official evidence submitted..."
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Supporting Document Link (RERA Order, OC, Nodal Bank Certificate)
                </label>
                <input
                  type="url"
                  required
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div className="p-3 rounded border border-[var(--line)] bg-[var(--soft)] text-[11px] text-[var(--muted)] leading-relaxed">
                <strong>Policy Reminder:</strong> Right of reply reviews are strictly evidentiary. Factual errors are corrected publicly without fees. Promotional opinions or subjective claims are not eligible for review.
              </div>

              <Captcha key={captchaVersion} onToken={setCaptcha} />
              {error && <p role="alert" className="text-rose-400">{error}</p>}
              <button
                type="submit"
                disabled={busy || (!!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !captcha)}
                className="gold-btn w-full py-3 rounded text-xs font-semibold flex items-center justify-center gap-2 mt-4"
              >
                <Send className="w-4 h-4" />
                <span>Submit Evidence for Review</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[var(--ink)]">
              Right of Reply Submitted
            </h3>
            <p className="text-xs text-[var(--muted)] max-w-sm mx-auto leading-relaxed">
              Your submission for <strong>{builderName}</strong> regarding <em>{claimSection}</em> has been assigned ticket <strong>{ticket}</strong>. Our senior research editor will verify the submitted document and respond after review.
            </p>
            <button
              onClick={closeRightOfReply}
              className="gold-btn px-6 py-2.5 rounded text-xs mt-4"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
