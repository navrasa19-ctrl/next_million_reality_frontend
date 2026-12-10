import Link from 'next/link';
import { notFound } from 'next/navigation';
import hreraData from '@/lib/data/hrera-listings.json';

type HreraProject = {
  id: string;
  name: string;
  developer: string;
  promoter: string;
  market: string;
  marketName: string;
  sector: string;
  town: string;
  address: string;
  type: string;
  rera: {
    projectId: string;
    certificate: string;
    validUntil: string;
    detailUrl: string;
    source: string;
    asOf: string;
  };
  research: {
    status: string;
    score: number | null;
    grade: string | null;
  };
  developerId?: string;
  flags?: {
    defaulter?: boolean;
  };
};

const listings = hreraData as HreraProject[];

export function generateStaticParams() {
  return listings.map((p) => ({ slug: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = listings.find((p) => p.id === slug);
  if (!project) notFound();

  const rated =
    project.research?.status === 'published' && project.research.score != null;

  return (
    <div className="nm-demo" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <main style={{ flex: 1, paddingBlock: '56px 80px' }}>
        <div className="wrap" style={{ maxWidth: 1040, margin: '0 auto', paddingInline: '20px' }}>
          <div style={{ fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--dim)', marginBottom: 18, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/listings">Listings</Link>
            <span>/</span>
            <span style={{ color: 'var(--fg)' }}>{project.name}</span>
          </div>

          <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: 32, marginBottom: 32 }}>
            <span className="eyebrow">{project.marketName || 'Gurugram'}</span>
            <h1 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 500, lineHeight: 1.05, margin: '14px 0 12px' }}>
              {project.name}
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: 16 }}>
              Promoted by <strong style={{ color: 'var(--fg)' }}>{project.developer || project.promoter}</strong>
              {project.sector ? ` · ${project.sector}` : ''}
              {project.type ? ` · ${project.type}` : ''}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
              <Link
                href={`/?project=${encodeURIComponent(project.name)}#request`}
                className="btn btn-gold"
              >
                {rated ? 'Get the report ↗' : 'Request free report ↗'}
              </Link>
              <Link href="/listings" className="btn">
                Back to all listings
              </Link>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <div style={{ border: '1px solid var(--line)', borderRadius: 18, padding: 24, background: 'var(--raise)' }}>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: 22, marginBottom: 14 }}>HRERA Registration</h2>
              <dl style={{ display: 'grid', gap: 12, margin: 0, fontSize: 14 }}>
                <div>
                  <dt style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--dim)', textTransform: 'uppercase' }}>Registration ID</dt>
                  <dd style={{ margin: '4px 0 0', fontFamily: 'var(--mono)' }}>{project.rera.projectId}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--dim)', textTransform: 'uppercase' }}>Valid Until</dt>
                  <dd style={{ margin: '4px 0 0', fontFamily: 'var(--mono)', color: 'var(--good)' }}>{project.rera.validUntil || '—'}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--dim)', textTransform: 'uppercase' }}>Certificate</dt>
                  <dd style={{ margin: '4px 0 0', color: 'var(--muted)', wordBreak: 'break-word' }}>{project.rera.certificate || '—'}</dd>
                </div>
                {project.rera.detailUrl && (
                  <div>
                    <a
                      href={project.rera.detailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--gold-hi)', textDecoration: 'underline', fontSize: 13, fontFamily: 'var(--mono)' }}
                    >
                      View on HRERA portal ↗
                    </a>
                  </div>
                )}
              </dl>
            </div>

            <div style={{ border: '1px solid var(--line)', borderRadius: 18, padding: 24, background: 'var(--raise)' }}>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: 22, marginBottom: 14 }}>Location & Research</h2>
              <dl style={{ display: 'grid', gap: 12, margin: 0, fontSize: 14 }}>
                <div>
                  <dt style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--dim)', textTransform: 'uppercase' }}>Micro-market</dt>
                  <dd style={{ margin: '4px 0 0' }}>{project.marketName}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--dim)', textTransform: 'uppercase' }}>Registered Address</dt>
                  <dd style={{ margin: '4px 0 0', color: 'var(--muted)' }}>{project.address || project.sector || '—'}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--dim)', textTransform: 'uppercase' }}>NextMillion Research</dt>
                  <dd style={{ margin: '4px 0 0', color: 'var(--muted)' }}>
                    {rated ? `${project.research.score} / 100 (Grade ${project.research.grade})` : 'Not yet rated — request a report to prioritise it.'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
