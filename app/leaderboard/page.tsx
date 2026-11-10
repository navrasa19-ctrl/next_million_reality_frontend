'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BUILDERS } from '@/lib/data/builders';
import { Builder } from '@/types';
import { getBuilders } from '@/lib/api/services';
import { useApp } from '@/lib/context/AppContext';

export default function LeaderboardPage() {
  const { openRequestModal } = useApp();
  const [builders, setBuilders] = useState<Builder[]>(BUILDERS);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'delivered' | 'established'>('score');

  useEffect(() => {
    let active = true;
    getBuilders().then((items) => {
      if (active && items.length > 0) {
        setBuilders(items);
      }
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filtered = builders.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.headquarters.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = !gradeFilter || b.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  }).sort((a, b) => {
    if (sortBy === 'score') return b.score - a.score;
    if (sortBy === 'delivered') return b.deliveryRecord.delivered - a.deliveryRecord.delivered;
    if (sortBy === 'established') return a.established - b.established;
    return 0;
  });

  return (
    <div className="section" id="leaderboard">
      <div className="wrap">
        {/* Navigation connection back to Home */}
        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/#leaderboard" className="textlink">
            ← Back to Home Leaderboard Section
          </Link>
          <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'monospace' }}>
            {filtered.length} audited developer entities
          </span>
        </div>

        {/* Section Header */}
        <div className="sectionhead">
          <div>
            <div className="eyebrow">Public empirical rankings</div>
            <h1>Gurgaon developer due diligence leaderboard.</h1>
          </div>
          <span className="tagline">Objective, evidence-backed scores</span>
        </div>

        {/* Filter and Search Bar */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
          <input
            placeholder="Search developer or headquarters..."
            aria-label="Search developers"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: '1 1 240px',
              minWidth: 200,
              padding: 12,
              background: 'var(--card)',
              border: '1px solid var(--line)',
              borderRadius: 3,
              color: 'var(--ink)'
            }}
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'score' | 'delivered' | 'established')}
            style={{
              padding: 12,
              background: 'var(--card)',
              border: '1px solid var(--line)',
              borderRadius: 3,
              color: 'var(--gold)',
              fontWeight: 600
            }}
          >
            <option value="score">Sort by NextMillion Score</option>
            <option value="delivered">Sort by Projects Delivered</option>
            <option value="established">Sort by Founding Year</option>
          </select>
        </div>

        {/* Grade Filter Pills */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginRight: 4 }}>
            Filter by Grade:
          </span>
          {['', 'A', 'B', 'C'].map((g) => (
            <button
              key={g}
              onClick={() => setGradeFilter(g)}
              className={`pill ${gradeFilter === g ? 'active' : ''}`}
              style={{
                cursor: 'pointer',
                background: gradeFilter === g ? 'var(--gold)' : 'var(--card)',
                color: gradeFilter === g ? '#000' : 'var(--muted)',
                borderColor: gradeFilter === g ? 'var(--gold)' : 'var(--line)',
                fontWeight: gradeFilter === g ? 700 : 500
              }}
            >
              {g ? `Grade ${g}` : 'All Grades'}
            </button>
          ))}
        </div>

        {/* Leaderboard Table matching demo HTML */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 3, overflowX: 'auto', marginBottom: 30 }}>
          <table className="leaderboard" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ width: 60, textAlign: 'center' }}>Rank</th>
                <th>Developer Entity</th>
                <th>NextMillion Score</th>
                <th>Grade</th>
                <th>Track Record</th>
                <th>On-Time Rate</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((builder, idx) => (
                <tr key={builder.id}>
                  <td style={{ textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, color: 'var(--gold)' }}>
                    #{idx + 1}
                  </td>
                  <td>
                    <Link
                      href={`/builders/${builder.slug}`}
                      style={{ font: '600 16px Fraunces, serif', color: 'var(--ink)', textDecoration: 'none', display: 'block' }}
                    >
                      {builder.name}
                    </Link>
                    <span style={{ fontSize: 11, color: 'var(--muted)' }}>
                      HQ: {builder.headquarters} · Est. {builder.established}
                    </span>
                  </td>
                  <td>
                    <strong style={{ font: '700 18px Fraunces, serif', color: 'var(--bright)' }}>
                      {builder.score} / 100
                    </strong>
                  </td>
                  <td>
                    <span className={`gradebadge ${builder.grade.toLowerCase()}`}>
                      Grade {builder.grade}
                    </span>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {builder.deliveryRecord.delivered} delivered · {builder.deliveryRecord.ongoing} ongoing
                  </td>
                  <td>
                    <span style={{ fontFamily: 'monospace', color: '#34d399', fontWeight: 600 }}>
                      {Math.round((builder.deliveryRecord.delivered / (builder.deliveryRecord.delivered + builder.deliveryRecord.delayed || 1)) * 100)}%
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn outline"
                      style={{ padding: '6px 12px', fontSize: 11 }}
                      onClick={() => openRequestModal(builder.name)}
                    >
                      Audit dossier ↗
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="disclaimer">
          Leaderboard positions are determined by audited primary records, RERA quarterly filings, and delivery timeliness. NextMillion accepts no advertising, placement fees, or developer sponsorships.
        </p>
      </div>
    </div>
  );
}
