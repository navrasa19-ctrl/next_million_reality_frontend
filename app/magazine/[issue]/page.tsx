import React from 'react';
import { notFound } from 'next/navigation';
import { MAGAZINE_ISSUES } from '@/lib/data/magazine';
import Link from 'next/link';

interface MagazinePageProps {
  params: Promise<{ issue: string }>;
}

export function generateStaticParams() {
  return MAGAZINE_ISSUES.map((i) => ({
    issue: i.id,
  }));
}

export default async function MagazineIssuePage({ params }: MagazinePageProps) {
  const { issue: issueId } = await params;
  const issue = MAGAZINE_ISSUES.find((i) => i.id === issueId);

  if (!issue) {
    notFound();
  }

  const { sampleArticle } = issue;

  return (
    <div className="section">
      <div className="wrap" style={{ maxWidth: 860 }}>
        {/* Navigation connection back to Home and Magazine */}
        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/#magazine" className="textlink">
            ← Back to Home Magazine Section
          </Link>
          <Link href="/magazine" className="textlink">
            All Issues Archive →
          </Link>
        </div>

        {/* Article Header */}
        <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: 24, marginBottom: 32 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            <span className="pill">{issue.issueNumber} · {issue.publishDate}</span>
            <span style={{ fontSize: 11, color: '#34d399', fontFamily: 'monospace' }}>
              ✓ Verified Investigative Excerpt
            </span>
          </div>

          <h1 style={{ font: '600 36px/1.2 Fraunces, serif', color: 'var(--ink)', margin: '8px 0 12px' }}>
            {sampleArticle.title}
          </h1>

          <p style={{ font: 'italic 18px Fraunces, serif', color: 'var(--gold)', margin: '0 0 16px' }}>
            {sampleArticle.subtitle}
          </p>

          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--muted)', paddingTop: 12, borderTop: '1px solid var(--line)' }}>
            <span>By <strong>{sampleArticle.author}</strong></span>
            <span>·</span>
            <span>{sampleArticle.readTime}</span>
            <span>·</span>
            <span style={{ color: 'var(--gold)' }}>Gurgaon Real Estate Intelligence</span>
          </div>
        </div>

        {/* Article Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, fontSize: 15, lineHeight: 1.8, color: 'var(--ink)' }}>
          {sampleArticle.sections.map((sec, idx) => (
            <div key={idx} style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 28, borderRadius: 3 }}>
              {sec.heading && (
                <h2 style={{ font: '600 22px Fraunces, serif', color: 'var(--gold)', margin: '0 0 14px' }}>
                  {sec.heading}
                </h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.7, margin: '0 0 12px' }}>
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Full Issue TOC Box */}
        <div style={{ marginTop: 40, background: 'var(--soft)', border: '1px solid var(--line)', padding: 28, borderRadius: 3 }}>
          <div className="eyebrow" style={{ marginBottom: 6 }}>Full Issue Table of Contents</div>
          <h3 style={{ font: '600 20px Fraunces, serif', color: 'var(--ink)', marginBottom: 16 }}>
            {issue.title} — {issue.issueNumber}
          </h3>
          <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--muted)', fontSize: 13, lineHeight: 1.8 }}>
            {issue.tableOfContents.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
            <Link href="/request-report" className="btn gold">
              Request Full Builder Report Card →
            </Link>
            <Link href="/magazine" className="btn outline">
              Browse More Issues
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
