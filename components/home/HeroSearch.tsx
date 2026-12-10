'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import searchIndexData from '@/lib/data/search-index.json';
import './HeroSearch.css';

interface SearchEntry {
  k: 'p' | 'd';
  u: string;
  n: string;
  s: string;
  q?: string;
}

interface IndexedEntry extends SearchEntry {
  _n: string;
  _a: string;
  href: string;
}

const norm = (s: string) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const INDEX: IndexedEntry[] = (searchIndexData as SearchEntry[]).map((r) => ({
  ...r,
  _n: norm(r.n),
  _a: norm(`${r.n} ${r.s} ${r.q || ''}`),
  href: '/' + r.u.replace(/\.html$/, ''),
}));

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const matches = useMemo(() => {
    const tokens = norm(query).split(' ').filter(Boolean);
    if (!tokens.length) return [];
    const joined = tokens.join(' ');
    return INDEX.filter((r) => tokens.every((w) => r._a.includes(w)))
      .map((r) => ({
        r,
        score:
          (r._n.startsWith(tokens[0]) ? 0 : r._n.includes(joined) ? 1 : 2) +
          (r.k === 'd' ? 0.5 : 0),
      }))
      .sort((a, b) => a.score - b.score || a.r.n.localeCompare(b.r.n))
      .slice(0, 8)
      .map((x) => x.r);
  }, [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const trimmed = query.trim();
  const allHref = `/listings?q=${encodeURIComponent(trimmed)}`;
  const totalItems = matches.length + 1; // matches + "all" link

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open && trimmed) setOpen(true);
      setSel((prev) => (prev + 1 + totalItems) % totalItems);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open && trimmed) setOpen(true);
      setSel((prev) => (prev - 1 + totalItems) % totalItems);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const targetIndex = sel >= 0 ? sel : 0;
      const targetHref =
        targetIndex < matches.length ? matches[targetIndex].href : allHref;
      setOpen(false);
      router.push(targetHref);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (sel < 0 || !listRef.current) return;
    const links = listRef.current.querySelectorAll('a');
    links[sel]?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  const showList = open && trimmed.length > 0;

  return (
    <div className="hsearch" role="search" ref={wrapRef}>
      <label htmlFor="hq" className="sr">
        Check any project or developer
      </label>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="7" cy="7" r="5" />
        <path d="M11 11l3.5 3.5" />
      </svg>
      <input
        id="hq"
        type="search"
        placeholder="Check any project, developer or RERA number"
        autoComplete="off"
        role="combobox"
        aria-expanded={showList}
        aria-controls="hres"
        aria-autocomplete="list"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSel(-1);
          setOpen(true);
        }}
        onFocus={() => {
          if (trimmed) setOpen(true);
        }}
        onKeyDown={handleKeyDown}
      />
      <span className="hs-k">526 projects · 541 developers</span>
      <ul id="hres" role="listbox" ref={listRef} hidden={!showList}>
        {matches.map((r, i) => (
          <li key={r.href + i} role="option" aria-selected={sel === i}>
            <Link
              href={r.href}
              aria-selected={sel === i}
              onClick={() => setOpen(false)}
            >
              <span className="t">{r.k === 'p' ? 'Project' : 'Developer'}</span>
              <b>{r.n}</b>
              <small>{r.s}</small>
            </Link>
          </li>
        ))}
        <li className="all">
          <Link
            href={allHref}
            aria-selected={sel === matches.length}
            onClick={() => setOpen(false)}
          >
            {matches.length
              ? 'See all matches in Listings ↗'
              : `No direct match. Search all listings for “${trimmed}” ↗`}
          </Link>
        </li>
      </ul>
    </div>
  );
}
