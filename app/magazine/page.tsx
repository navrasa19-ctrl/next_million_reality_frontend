'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MAGAZINE_ISSUES } from '@/lib/data/magazine';
import { subscribeMagazine } from '@/lib/api/services';

export default function MagazinePage() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      const result = await subscribeMagazine({ email });
      if (result.success) setIsSubscribed(true);
      else setError(result.message);
    } catch {
      setError('Subscription failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="section alt" id="magazine">
      <div className="wrap">
        {/* Navigation connection back to Home */}
        <div style={{ marginBottom: 20 }}>
          <Link href="/#magazine" className="textlink">
            ← Back to Home Magazine Section
          </Link>
        </div>

        {/* Section Header */}
        <div className="sectionhead">
          <div>
            <div className="eyebrow">The NextMillion Magazine</div>
            <h1>Investigative real estate journalism.</h1>
          </div>
          <span className="tagline">Data-led, developer-agnostic commentary</span>
        </div>

        {/* Magazine Grid matching demo HTML */}
        <div className="magazine" style={{ marginBottom: 40 }}>
          {MAGAZINE_ISSUES.map((issue, idx) => {
            const isAlt = idx % 2 === 1;
            const coverStyle = isAlt
              ? {
                  background: 'linear-gradient(135deg, #17201c 0%, #2c3d34 100%)',
                  borderBottom: '1px solid #3c5446'
                }
              : undefined;

            const numStyle = isAlt ? { color: '#6ea28b' } : undefined;
            const titleColor = isAlt ? '#d8eedf' : '#f6e7bf';

            return (
              <article key={issue.id} className="issue">
                <div className="cover" style={coverStyle}>
                  <span className="pill">{issue.issueNumber} · {issue.publishDate}</span>
                  <div className="issuenum" style={numStyle}>
                    0{idx + 1}
                  </div>
                  <h3 style={{ margin: 0, font: '600 24px Fraunces, serif', color: titleColor }}>
                    {issue.title}
                  </h3>
                  <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4, fontStyle: 'italic', color: titleColor }}>
                    {issue.subtitle}
                  </div>
                </div>

                <div className="issuebody">
                  <p style={{ margin: '0 0 14px', color: 'var(--muted)', fontSize: 13, lineHeight: 1.6 }}>
                    {issue.summary}
                  </p>

                  <div style={{ margin: '14px 0', borderTop: '1px solid var(--line)', paddingTop: 12 }}>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--bright)', marginBottom: 8, fontWeight: 700 }}>
                      Featured Articles &amp; Case Studies:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16, color: 'var(--muted)', fontSize: 12, lineHeight: 1.6 }}>
                      {issue.tableOfContents.slice(0, 3).map((toc, tIdx) => (
                        <li key={tIdx} style={{ marginBottom: 4 }}>
                          {toc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                    <span style={{ fontSize: 11, color: 'var(--muted)' }}>
                      {issue.sampleArticle.readTime}
                    </span>
                    <Link href={`/magazine/${issue.id}`} className="textlink">
                      Read full issue article →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quarterly Dispatch Subscription Card */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', padding: 32, borderRadius: 3 }}>
          <div className="split" style={{ alignItems: 'center' }}>
            <div>
              <div className="eyebrow">Quarterly Dispatch</div>
              <h2 style={{ font: '600 28px Fraunces, serif', color: 'var(--ink)', margin: '6px 0 10px' }}>
                Receive unvarnished investigative dispatches.
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                We publish quarterly forensic analyses on Gurgaon delivery milestones, RERA escrow enforcement, and true pricing trends. No marketing brochures, no sponsored content.
              </p>
            </div>

            <div style={{ background: 'var(--soft)', border: '1px solid var(--line)', padding: 24, borderRadius: 3 }}>
              {isSubscribed ? (
                <div style={{ textAlign: 'center', padding: '12px 0' }}>
                  <div style={{ fontSize: 24, color: '#34d399', marginBottom: 8 }}>✓</div>
                  <strong style={{ color: 'var(--ink)', display: 'block', fontSize: 14 }}>
                    Subscription Confirmed
                  </strong>
                  <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 4 }}>
                    You will receive our next quarterly investigative journal in your inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="form" style={{ margin: 0 }}>
                  <label htmlFor="dispatchEmail" style={{ marginTop: 0 }}>Your Email Address</label>
                  <input
                    id="dispatchEmail"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    type="submit"
                      disabled={isSubmitting}
                    className="btn gold"
                    style={{ width: '100%', marginTop: 14 }}
                  >
                    Subscribe to Journal Dispatches →
                  </button>
                  {error && <p role="alert">{error}</p>}
                  <p className="notice" style={{ textAlign: 'center', marginBottom: 0 }}>
                    Strict zero-spam policy. Unsubscribe anytime in one click.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
