'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BUILDERS } from '@/lib/data/builders';
import { Builder } from '@/types';
import { getBuilders } from '@/lib/api/services';
import { GradeBadge } from '@/components/common/GradeBadge';
import { ScoreRing } from '@/components/common/ScoreRing';
import { Search, Building2, ArrowRight } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

export default function BuildersDirectoryPage() {
  const { openRightOfReply } = useApp();
  const [builders, setBuilders] = useState<Builder[]>(BUILDERS);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');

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

  const filteredBuilders = builders.filter((b) => {
    const matchesSearch = 
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.headquarters.toLowerCase().includes(search.toLowerCase()) ||
      b.description.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = !gradeFilter || b.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  }).sort((a, b) => b.score - a.score);

  return (
    <div className="wrap py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[var(--line)] pb-8">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            <span>Developer Accountability Registry</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)] mt-1">
            Gurgaon Builder Directory
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 max-w-xl">
            Audit developers by delivery velocity, past completion track records, RERA escrow discipline, and consumer tribunal litigation history.
          </p>
        </div>

        <Link
          href="/leaderboard"
          className="gold-btn px-4 py-2.5 rounded text-xs font-semibold flex items-center gap-1.5 shadow-sm"
        >
          <span>View Public Leaderboard</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Filter and Search */}
      <div className="card-panel p-4 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search builder name, headquarters..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-[11px] text-[var(--muted)]">Filter Grade:</span>
          {['', 'A', 'B', 'C'].map((g) => (
            <button
              key={g}
              onClick={() => setGradeFilter(g)}
              className={`px-3 py-1 rounded text-xs transition-all ${
                gradeFilter === g
                  ? 'bg-[var(--bright)] text-black font-bold'
                  : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--bright)]'
              }`}
            >
              {g ? `Grade ${g}` : 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Builders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBuilders.map((builder) => (
          <div
            key={builder.id}
            className="card-panel rounded-lg p-6 flex flex-col justify-between hover:border-[var(--bright)]/60 transition-all duration-300 space-y-5"
          >
            <div>
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[var(--ink)] hover:text-[var(--bright)] transition-colors">
                    <Link href={`/builders/${builder.slug}`}>
                      {builder.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">{builder.headquarters}</p>
                </div>
                <ScoreRing score={builder.score} size="sm" />
              </div>

              <div className="flex items-center gap-2 my-2">
                <GradeBadge grade={builder.grade} size="sm" />
                <span className="text-[10px] text-emerald-400 font-mono">
                  Trend: {builder.trend}
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono ml-auto">
                  Est. {builder.established}
                </span>
              </div>

              <p className="text-xs text-[var(--muted)] line-clamp-3 leading-relaxed mt-3">
                {builder.description}
              </p>

              {/* Delivery Stats Badge */}
              <div className="grid grid-cols-3 gap-2 my-4 p-3 rounded border border-[var(--line)] bg-[var(--soft)]/50 text-center">
                <div>
                  <span className="text-[10px] text-[var(--muted)] uppercase block">Delivered</span>
                  <strong className="text-sm font-mono font-bold text-emerald-400">{builder.deliveryRecord.delivered}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-[var(--muted)] uppercase block">Delayed</span>
                  <strong className="text-sm font-mono font-bold text-amber-400">{builder.deliveryRecord.delayed}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-[var(--muted)] uppercase block">Ongoing</span>
                  <strong className="text-sm font-mono font-bold text-[var(--bright)]">{builder.deliveryRecord.ongoing}</strong>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--line)] flex justify-between items-center text-xs">
              <button
                onClick={() => openRightOfReply(builder.name)}
                className="text-[10px] text-[var(--muted)] hover:text-[var(--bright)] underline"
              >
                Right of Reply
              </button>
              <Link
                href={`/builders/${builder.slug}`}
                className="text-xs font-semibold text-[var(--bright)] hover:underline flex items-center gap-1"
              >
                <span>Full Audit Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
