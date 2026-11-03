'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { 
  UserCircle, 
  FileText, 
  Clock, 
  Download, 
  ArrowUpRight, 
  Scale, 
  KeyRound,
  Trash2,
  Bell
} from 'lucide-react';
import Link from 'next/link';

export default function UserAccountDashboardPage() {
  const { 
    user, 
    setUser, 
    reportRequests, 
    openRequestModal, 
    comparedProjectIds, 
    removeComparedProject 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'reports' | 'comparisons' | 'preferences'>('reports');
  
  // Login simulation state
  const [loginPhone, setLoginPhone] = useState('+91 98112 34567');
  const [loginName, setLoginName] = useState('Aditya Sharma');

  const handleSimulateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ name: loginName, phone: loginPhone, email: 'aditya.sharma@example.com' });
  };

  const handleSignOut = () => {
    setUser(null);
  };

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

      {/* Guest Login Simulation Box if not logged in */}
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

          <form onSubmit={handleSimulateLogin} className="space-y-3 text-xs text-left">
            <div>
              <label className="block font-semibold text-[var(--ink)] mb-1">Your Name</label>
              <input
                type="text"
                required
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
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] font-mono"
              />
            </div>
            <button
              type="submit"
              className="gold-btn w-full py-3 rounded text-xs font-semibold mt-2"
            >
              Simulate Instant One-Time Sign In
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
                {reportRequests.map((req) => (
                  <div
                    key={req.id}
                    className="card-panel p-6 sm:p-7 rounded-lg border border-[var(--line)] shadow-md space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-[var(--line)]">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[var(--bright)]">
                            {req.referenceNumber}
                          </span>
                          <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                            req.isFree 
                              ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                              : 'border-[var(--bright)] text-[var(--bright)] bg-[var(--bright)]/10'
                          }`}>
                            {req.type} Report ({req.isFree ? 'Free' : 'Paid'})
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl font-bold text-[var(--ink)] mt-1">
                          {req.projectName}
                        </h3>
                        <span className="text-[11px] text-[var(--muted)]">
                          Requested: {req.createdAt} · User Type: {req.userType}
                        </span>
                      </div>

                      {/* Status Badge */}
                      <div className="text-right">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold font-mono ${
                          req.status === 'Ready' || req.status === 'Delivered'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                        }`}>
                          <Clock className="w-3.5 h-3.5" />
                          <span>Status: {req.status}</span>
                        </span>
                        <span className="block text-[10px] text-[var(--muted)] mt-1">
                          Assigned: {req.assignedAnalyst || 'Research Desk'}
                        </span>
                      </div>
                    </div>

                    {/* Status Stepper Progression */}
                    <div className="pt-2">
                      <div className="flex justify-between items-center text-[10px] text-[var(--muted)] mb-2 font-mono">
                        <span className="text-[var(--bright)] font-semibold">1. Requested</span>
                        <span className="text-[var(--bright)] font-semibold">2. Phone Verified</span>
                        <span className={req.status !== 'Requested' ? 'text-[var(--bright)] font-semibold' : ''}>3. In Research</span>
                        <span className={req.status === 'Ready' || req.status === 'Delivered' ? 'text-emerald-400 font-bold' : ''}>4. Ready & Delivered</span>
                      </div>
                      <div className="w-full bg-[var(--soft)] h-2 rounded-full overflow-hidden border border-[var(--line)]">
                        <div
                          className="bg-gradient-to-r from-[#d9a94f] to-emerald-400 h-full rounded-full transition-all duration-700"
                          style={{
                            width:
                              req.status === 'Delivered' || req.status === 'Ready'
                                ? '100%'
                                : req.status === 'In review'
                                ? '75%'
                                : req.status === 'In research'
                                ? '50%'
                                : '25%'
                          }}
                        />
                      </div>
                    </div>

                    {/* Deliverable Actions */}
                    <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
                      <span className="text-[11px] text-[var(--muted)]">
                        Notification channel: WhatsApp <strong className="text-[var(--ink)] font-mono">{req.phone}</strong>
                      </span>

                      {req.status === 'Ready' || req.status === 'Delivered' ? (
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <button
                            onClick={() => alert(`Simulating secure expiring PDF download for ${req.projectName}...`)}
                            className="gold-btn px-4 py-2 rounded text-xs font-semibold flex items-center gap-1.5 shadow-sm w-full sm:w-auto justify-center"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download Builder Report Card (PDF)</span>
                          </button>
                        </div>
                      ) : (
                        <div className="text-amber-400 text-xs flex items-center gap-1.5 font-medium">
                          <span>Analyst actively compiling RERA & deed evidence. Expected within {req.turnaroundHours}.</span>
                        </div>
                      )}
                    </div>
                  </div>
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
                      setUser(null);
                      alert('Your account data has been erased.');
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
