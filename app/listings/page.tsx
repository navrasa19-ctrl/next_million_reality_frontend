'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';
import { Project } from '@/types';
import { getProjects } from '@/lib/api/services';

export default function ListingsPage() {
  const { openRequestModal, openQuickView } = useApp();
  const [projects, setProjects] = useState<Project[]>(PROJECTS);

  const [search, setSearch] = useState('');
  const [marketFilter, setMarketFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [sortBy, setSortBy] = useState<'appreciation' | 'score' | 'priceAsc' | 'priceDesc'>('appreciation');

  useEffect(() => {
    let active = true;
    getProjects().then((items) => {
      if (active && items.length > 0) {
        setProjects(items);
      }
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.builderName.toLowerCase().includes(search.toLowerCase()) ||
      p.marketName.toLowerCase().includes(search.toLowerCase());
    const matchesMarket = !marketFilter || p.marketName === marketFilter;
    const matchesStatus = !statusFilter || p.status === statusFilter;
    const matchesGrade = !gradeFilter || p.grade === gradeFilter;
    return matchesSearch && matchesMarket && matchesStatus && matchesGrade;
  }).sort((a, b) => {
    if (sortBy === 'appreciation') return b.scenarios.base - a.scenarios.base;
    if (sortBy === 'score') return b.score - a.score;
    if (sortBy === 'priceAsc') return a.pricePerSqFt - b.pricePerSqFt;
    if (sortBy === 'priceDesc') return b.pricePerSqFt - a.pricePerSqFt;
    return 0;
  });

  return (
    <div className="section" id="listings">
      <div className="wrap">
        {/* Navigation connection back to Home */}
        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/#listings" className="textlink">
            ← Back to Home Overview
          </Link>
          <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'monospace' }}>
            Showing {filtered.length} of {PROJECTS.length} monitored developments
          </span>
        </div>

        {/* Section Header */}
        <div className="sectionhead">
          <div>
            <div className="eyebrow">Explore the market</div>
            <h1 style={{ font: '600 clamp(32px, 4vw, 44px)/1.1 var(--font-fraunces), serif', letterSpacing: '-0.03em', margin: '8px 0 12px', color: 'var(--ink)' }}>
              Projects worth a closer look.
            </h1>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '15px', maxWidth: '520px', lineHeight: 1.6 }}>
            Browse through a research lens. Every listing shows its NextMillion Score — whatever the commercial terms.
          </p>
        </div>

        {/* Filters and Controls */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <input
            id="projectSearch"
            placeholder="Search projects, builders or locations..."
            aria-label="Search projects"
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
            id="marketFilter"
            aria-label="Filter by market"
            value={marketFilter}
            onChange={(e) => setMarketFilter(e.target.value)}
            style={{
              padding: 12,
              background: 'var(--card)',
              border: '1px solid var(--line)',
              borderRadius: 3,
              color: 'var(--ink)'
            }}
          >
            <option value="">All micro-markets</option>
            <option>Dwarka Expressway</option>
            <option>Golf Course Ext</option>
            <option>Golf Course Road</option>
            <option>New Gurgaon</option>
            <option>Southern Peripheral</option>
            <option>Sohna Road</option>
          </select>

          <select
            id="statusFilter"
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: 12,
              background: 'var(--card)',
              border: '1px solid var(--line)',
              borderRadius: 3,
              color: 'var(--ink)'
            }}
          >
            <option value="">All statuses</option>
            <option>Under construction</option>
            <option>Ready to move</option>
          </select>

          <select
            id="sortBy"
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'appreciation' | 'score' | 'priceAsc' | 'priceDesc')}
            style={{
              padding: 12,
              background: 'var(--card)',
              border: '1px solid var(--line)',
              borderRadius: 3,
              color: 'var(--gold)',
              fontWeight: 600
            }}
          >
            <option value="appreciation">Sort: Base Appreciation (High to Low)</option>
            <option value="score">Sort: NextMillion Score (High to Low)</option>
            <option value="priceAsc">Sort: Price/sq ft (Low to High)</option>
            <option value="priceDesc">Sort: Price/sq ft (High to Low)</option>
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

        {/* 3-Column Grid matching demo HTML */}
        <div className="grid3" id="projectGrid">
          {filtered.map((proj, idx) => {
            const visualClass =
              idx % 3 === 1 ? 'projectvisual v2' : idx % 3 === 2 ? 'projectvisual v3' : 'projectvisual';

            return (
              <article
                key={proj.id}
                className="card project"
                data-market={proj.marketName}
                data-status={proj.status}
                data-search={`${proj.name} ${proj.builderName} ${proj.marketName}`.toLowerCase()}
              >
                <div className={visualClass} />
                <div className="projectbody">
                  <span className="pill">{proj.status}</span>
                  <h3>
                    <Link href={`/listings/${proj.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {proj.name}
                    </Link>
                  </h3>
                  <div className="meta">
                    <span>{proj.marketName}</span>
                    <span>{proj.unitTypes}</span>
                  </div>
                  <div className="meta" style={{ marginTop: '10px' }}>
                    <span>Illustrative price</span>
                    <strong>₹{proj.pricePerSqFt.toLocaleString('en-IN')}/sq ft</strong>
                  </div>
                  <div className="scoreline">
                    <div>
                      <small style={{ color: 'var(--muted)' }}>NextMillion Score</small>
                      <br />
                      <strong>
                        {proj.score}
                        <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 400 }}> / 100</span>
                      </strong>
                    </div>
                    <span className="gradebadge">Grade {proj.grade}</span>
                  </div>
                  <p>
                    <b style={{ color: 'var(--ink)' }}>Sample base scenario:</b> {proj.scenarios.base}%/year
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 mt-4 pt-1">
                    <button
                      type="button"
                      className="btn outline w-full text-xs font-semibold py-2 px-2 justify-center text-center h-9"
                      onClick={() => openQuickView(proj.id)}
                    >
                      View details
                    </button>
                    <button
                      type="button"
                      className="btn gold w-full text-xs font-semibold py-2 px-2 justify-center text-center h-9"
                      onClick={() => openRequestModal(proj.name)}
                    >
                      Request report ↗
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Disclaimer matching demo HTML */}
        <p className="disclaimer">
          All project names, builders, prices, scores, grades, RERA references and appreciation scenarios on this platform are sample research data, not live financial recommendations. All appreciation figures, when published, are mathematical projections grounded in stated assumptions, not financial advice.
        </p>
      </div>
    </div>
  );
}
