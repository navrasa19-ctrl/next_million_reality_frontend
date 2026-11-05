'use client';

import React, { useEffect } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { PROJECTS } from '@/lib/data/projects';

export const ProjectQuickViewModal: React.FC = () => {
  const { quickViewProjectId, closeQuickView, openRequestModal } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuickView();
      }
    };
    if (quickViewProjectId) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quickViewProjectId, closeQuickView]);

  if (!quickViewProjectId) return null;

  const project = PROJECTS.find(
    (p) =>
      p.id === quickViewProjectId ||
      p.slug === quickViewProjectId ||
      p.id.replace(/-/g, '').includes(quickViewProjectId.replace(/-/g, '')) ||
      quickViewProjectId.replace(/-/g, '').includes(p.id.replace(/-/g, ''))
  );

  if (!project) return null;

  return (
    <div
      className="modal open"
      id="projectModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuickView();
      }}
    >
      <div className="modalbox">
        <button
          type="button"
          className="iconbtn close"
          id="closeProjectModal"
          aria-label="Close"
          onClick={closeQuickView}
        >
          ×
        </button>
        <div className="eyebrow">Illustrative project profile</div>
        <h2 id="projectModalTitle">{project.name}</h2>
        <div id="projectModalContent">
          <p style={{ color: 'var(--muted)', fontSize: '13px' }}>{project.summary}</p>
          <div className="grid3" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '9px', margin: '18px 0' }}>
            <div className="result">
              <small>Illustrative score</small>
              <strong>{project.score}/100 · {project.grade}</strong>
            </div>
            <div className="result">
              <small>Illustrative asking benchmark</small>
              <strong>₹{project.pricePerSqFt.toLocaleString('en-IN')}/sq ft</strong>
            </div>
            <div className="result">
              <small>Configuration</small>
              <strong>{project.unitTypes}</strong>
            </div>
            <div className="result">
              <small>Budget band</small>
              <strong>{project.budgetBand}</strong>
            </div>
          </div>

          <h3>Project snapshot</h3>
          <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: '1.7' }}>
            <b style={{ color: 'var(--ink)' }}>Builder:</b> {project.builderName}
            <br />
            <b style={{ color: 'var(--ink)' }}>Micro-market:</b> {project.marketName}
            <br />
            <b style={{ color: 'var(--ink)' }}>Status:</b> {project.status}
            <br />
            <b style={{ color: 'var(--ink)' }}>Possession:</b> {project.possession}
            <br />
            <b style={{ color: 'var(--ink)' }}>Demo RERA reference:</b> {project.reraNumber}
          </p>

          <h3>Illustrative appreciation scenarios</h3>
          <div className="resultgrid">
            <div className="result">
              <small>Conservative</small>
              <strong>{project.scenarios.conservative}%/yr</strong>
            </div>
            <div className="result">
              <small>Base case</small>
              <strong>{project.scenarios.base}%/yr</strong>
            </div>
            <div className="result">
              <small>Optimistic</small>
              <strong>{project.scenarios.optimistic}%/yr</strong>
            </div>
          </div>
          <p className="disclaimer">
            Scenario rates are invented solely to preview the interface. They are not forecasts, researched estimates or recommendations. No source data is attached to these fictional examples.
          </p>

          <h3>Risk flags to investigate</h3>
          <p style={{ fontSize: '13px', color: 'var(--muted)' }}>
            {project.risk || 'Possession timeline and final specifications require independent verification.'}
          </p>

          <h3>Evidence checklist</h3>
          <ul style={{ fontSize: '13px', color: 'var(--muted)', paddingLeft: '18px', lineHeight: '1.7' }}>
            <li>Verify registration and filings on the official Haryana RERA portal.</li>
            <li>Confirm possession commitments and construction status from dated records.</li>
            <li>Compare recent lawful transaction data and clearly labelled asking prices.</li>
            <li>Check litigation, approvals, maintenance charges and total acquisition costs.</li>
          </ul>
        </div>

        <button
          type="button"
          className="btn gold"
          data-request
          style={{ marginTop: '18px', width: '100%' }}
          onClick={() => {
            closeQuickView();
            openRequestModal(project.name);
          }}
        >
          Request a Builder Report Card ↗
        </button>
        <p className="notice">All details in this preview are fictional and are not verified project information.</p>
      </div>
    </div>
  );
};
