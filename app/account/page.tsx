'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { 
  UserCircle, 
  FileText, 
  ArrowUpRight, 
  Scale, 
  KeyRound,
  Trash2,
  Bell
} from 'lucide-react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api/client';
import { Captcha } from '@/components/common/Captcha';

export default function UserAccountDashboardPage() {
  const { 
    user, 
    setUser, 
    openRequestModal, 
    comparedProjectIds, 
    removeComparedProject 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'reports' | 'comparisons' | 'preferences'>('reports');
  
  const [loginPhone, setLoginPhone] = useState('+91 ');
  const [loginName, setLoginName] = useState('');
  const [challenge, setChallenge] = useState('');
  const [code, setCode] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaVersion, setCaptchaVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setAuthError('');
    try {
      if (!challenge) {
        const result = await apiFetch<{ challenge_id: string }>('/auth/otp/request', {
          method: 'POST', body: JSON.stringify({ phone: loginPhone.replace(/\s+/g, ''), name: loginName.trim() || undefined, channel: 'whatsapp', captcha_token: captcha || undefined }),
        }, 30000);
        if (!result.data?.challenge_id) throw new Error(result.error?.message || 'Could not send OTP.');
        setChallenge(result.data.challenge_id);
      } else {
        const response = await fetch('/api/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'verify', phone: loginPhone.replace(/\s+/g, ''), challenge_id: challenge, code }) });
        const result = await response.json();
        if (!response.ok || !result.user) throw new Error(result.error?.message || 'Verification failed.');
        setUser(result.user);
        setChallenge(''); setCode('');
      }
    } catch (error) { setAuthError(error instanceof Error ? error.message : 'Sign-in failed.'); }
    finally { setBusy(false); setCaptcha(''); setCaptchaVersion(v => v + 1); }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch('/api/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) });
      if (!response.ok) throw new Error('Sign out failed. Please retry.');
      setReportRequests([]);
      setUser(null);
    } catch { setAuthError('Sign out failed. Please retry.'); }
  };

  const [reportRequests, setReportRequests] = useState<Array<{ reference: string; type: string; status: string; free_flag: boolean; created_at: string; project_name: string }>>([]);
  const [reportsError, setReportsError] = useState('');
  useEffect(() => {
    if (!user) return;
    let active = true;
    fetch('/api/session?view=reports', { cache: 'no-store' }).then(async response => {
      if (!response.ok) throw new Error('Unable to load report history.');
      const result = await response.json();
      if (active) { setReportRequests(result.items || []); setReportsError(''); }
    }).catch(() => { if (active) setReportsError('Unable to load report history. Refresh to retry.'); });
    return () => { active = false; };
  }, [user]);

  const comparedProjects = PROJECTS.filter((p) => comparedProjectIds.includes(p.id));

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center gap-1.5">
            <UserCircle className="w-4 h-4" />
            <span>Client Workspace</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--ink)] mt-1">
            My Research & Reports
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            {user ? `Logged in as ${user.name} (${user.phone})` : 'Access your Builder Report Cards, status pipelines, and saved project comparisons.'}
          </p>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => openRequestModal()}
              className="gold-btn px-4 py-2 rounded text-xs font-semibold flex items-center gap-1.5"
            >
              <span>+ New Report Request</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleSignOut}
              className="px-3 py-2 rounded border border-[var(--line)] bg-[var(--soft)] text-xs text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Sign Out
            </button>
          </div>
        ) : null}
      </div>

      {authError && <p role="alert" className="text-rose-400">{authError}</p>}
      {/* Guest login */}
      {!user && (
        <div className="card-panel p-6 sm:p-8 rounded-lg max-w-md mx-auto space-y-4 border border-[var(--bright)]/40 shadow-xl text-center">
          <KeyRound className="w-10 h-10 text-[var(--bright)] mx-auto" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
              Sign In to View Your Reports
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              Authenticate with your verified mobile number to view live research status and download reports.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3 text-xs text-left">
            <div>
              <label className="block font-semibold text-[var(--ink)] mb-1">Your Name</label>
              <input
                type="text"
                required
                disabled={!!challenge || busy}
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[var(--ink)] mb-1">WhatsApp Mobile</label>
              <input
                type="tel"
                required
                disabled={!!challenge || busy}
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] font-mono"
              />
            </div>
            {challenge ? <label>Six-digit WhatsApp code<input required pattern="[0-9]{6}" maxLength={6} inputMode="numeric" autoComplete="one-time-code" value={code} onChange={e => setCode(e.target.value)} className="w-full p-2.5 border rounded" /></label> : <Captcha key={captchaVersion} onToken={setCaptcha} />}
            {challenge && <button type="button" disabled={busy} onClick={() => { setChallenge(''); setCode(''); }}>Change number or request another code</button>}
            <button
              disabled={busy || (!challenge && !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !captcha)}
              type="submit"
              className="gold-btn w-full py-3 rounded text-xs font-semibold mt-2"
            >
              {busy ? 'Please wait...' : challenge ? 'Verify code & sign in' : 'Send WhatsApp OTP'}
            </button>
          </form>
        </div>
      )}

      {/* Authenticated Dashboard */}
      {user && (
        <div className="space-y-8">
          {/* Navigation Tabs */}
          <div className="flex border-b border-[var(--line)] gap-6 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'reports'
                  ? 'border-[var(--bright)] text-[var(--bright)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Report Requests & History ({reportRequests.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('comparisons')}
              className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'comparisons'
                  ? 'border-[var(--bright)] text-[var(--bright)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Saved Comparisons ({comparedProjects.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('preferences')}
              className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'preferences'
                  ? 'border-[var(--bright)] text-[var(--bright)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Communication & Privacy</span>
            </button>
          </div>

          {/* TAB 1: REPORT REQUESTS LIFECYCLE */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {reportsError && <p role="alert">{reportsError}</p>}
                {!reportsError && reportRequests.length === 0 && <p>No reports to display.</p>}
                {reportRequests.map(req => (
                  <article key={req.reference} className="card-panel p-6 rounded-lg border border-[var(--line)]">
                    <span className="font-mono text-xs text-[var(--bright)]">{req.reference}</span>
                    <h3 className="font-serif text-xl">{req.project_name}</h3>
                    <p>{req.type} report · {req.free_flag ? 'Free' : 'Paid'}</p>
                    <p>Status: {req.status.replaceAll('_', ' ')}</p>
                    <p>Requested: {new Date(req.created_at).toLocaleDateString()}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: SAVED COMPARISONS */}
          {activeTab === 'comparisons' && (
            <div className="space-y-6">
              {comparedProjects.length > 0 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {comparedProjects.map((p) => (
                      <div key={p.id} className="card-panel p-5 rounded-lg border border-[var(--line)] flex justify-between items-center">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-[var(--bright)]">{p.marketName}</span>
                          <h4 className="font-serif text-lg font-bold text-[var(--ink)]">{p.name}</h4>
                          <span className="text-xs text-[var(--muted)]">Score: {p.score}/100 · {p.grade}</span>
                        </div>
                        <button
                          onClick={() => removeComparedProject(p.id)}
                          className="p-2 rounded text-[var(--muted)] hover:text-rose-400"
                          title="Remove from comparison"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link
                      href="/tools/compare"
                      className="gold-btn px-6 py-3 rounded text-xs font-semibold inline-flex items-center gap-2"
                    >
                      <span>Open Full Side-by-Side Matrix</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="card-panel p-8 text-center text-xs text-[var(--muted)] rounded-lg">
                  No projects saved in comparison. Add projects from the <Link href="/listings" className="text-[var(--bright)] underline">Listings catalog</Link>.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PREFERENCES & DATA DELETION */}
          {activeTab === 'preferences' && (
            <div className="card-panel p-8 rounded-lg max-w-xl space-y-6 border border-[var(--line)]">
              <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                Communication & Privacy Preferences
              </h3>
              <div className="space-y-4 text-xs text-[var(--muted)]">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="mt-0.5 accent-[#d9a94f]" />
                  <span>Receive WhatsApp notifications upon report completion and revision notices.</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="mt-0.5 accent-[#d9a94f]" />
                  <span>Receive quarterly NextMillion Journal research briefings.</span>
                </label>
              </div>

              <div className="pt-6 border-t border-[var(--line)] space-y-3">
                <h4 className="font-serif text-base font-bold text-rose-400">
                  Data Privacy & Erasure
                </h4>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  In compliance with applicable Indian data protection principles, you may delete your profile, verified phone record, and all saved report requests at any time.
                </p>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to delete your account and erase all request history?')) {
                      alert('Account deletion requires support until the account management integration is available.');
                    }
                  }}
                  className="px-4 py-2 rounded border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 text-xs font-semibold transition-colors"
                >
                  Delete Account & Erase All Records
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
